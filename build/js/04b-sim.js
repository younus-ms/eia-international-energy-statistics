/* ============================================================================
   Part 4b: the simulation screen — three kinds of arithmetic
   1. one indicator at a chosen rate (level)
   2. a share of another indicator, each growing at its own rate (share)
   3. two indicators that cross, and when (crossing)
   Each one prints its formula, marks the base year as measured and the rest as
   projected, and runs the same formula backwards where a target is meaningful.
   ========================================================================== */

/* the latest year in which both indicators have a value for this country */
function simBaseYear(a, b, cty) {
  var la = latest(a, cty), lb = latest(b, cty);
  if (!la || !lb) return null;
  var y = Math.min(la.y, lb.y), floor = Math.min(IND[a].y0 || 1900, IND[b].y0 || 1900);
  while (y >= floor) {
    if (val(a, cty, y) !== null && val(b, cty, y) !== null) return y;
    y--;
  }
  return null;
}
function simYears(y0, y1) {
  var out = [];
  for (var y = y0; y <= y1; y++) out.push(y);
  return out;
}
function simModeCard() {
  var opts = [["level", t("مؤشر واحد", "One indicator")],
              ["share", t("حصة من مؤشر آخر", "A share of another indicator")],
              ["cross", t("مؤشران يتقاطعان", "Two indicators crossing")]];
  return '<div class="card"><div class="controls">' +
    '<div class="ctl-h"><span class="ctl-i">▦</span>' + t("نوع الحساب", "Type of calculation") + "</div>" +
    '<div class="ctl-row"><div class="fld" style="flex:1 1 340px"><label for="simMode">' + t("النوع", "Type") + '</label>' +
    '<select id="simMode" style="width:100%">' + opts.map(function (o) {
      return '<option value="' + o[0] + '"' + (state.sim.mode === o[0] ? " selected" : "") + ">" + esc(o[1]) + "</option>";
    }).join("") + "</select></div></div>" +
    '<div class="ctl-notes">' + ex("ctl:simtype") + "</div></div></div>";
}
function indPicker(id, label, current) {
  return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '">' +
    CODES.map(function (c) { return '<option value="' + c + '"' + (c === current ? " selected" : "") + ">" + esc(iname(c)) + "</option>"; }).join("") + "</select></div>";
}
function ctyPicker(id, label, current) {
  return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '">' +
    CTC.map(function (c) { return '<option value="' + c + '"' + (c === current ? " selected" : "") + ">" + esc(cname(c)) + "</option>"; }).join("") + "</select></div>";
}
function hzPicker(id, label, current, from) {
  var opts = [2030, 2035, 2040, 2045, 2050].filter(function (y) { return y > from; });
  if (opts.indexOf(current) < 0) current = opts[0];
  return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '">' +
    opts.map(function (y) { return '<option value="' + y + '"' + (y === current ? " selected" : "") + ">" + y + "</option>"; }).join("") + "</select></div>";
}

function viewSimulate() {
  var h = "<h2>" + t("محاكاة", "Simulation") + "</h2>" +
    '<p class="lede">' + t("مش تنبؤ. ده حساب: آخر رقم مقاس، ومعدل تغيير تختاره أنت، والنتيجة معادلة ظاهرة — مش رقم منشور من EIA. تلات أنواع: مؤشر واحد، حصة من مؤشر آخر، وتقاطع مؤشرين.",
      "Not a forecast. It is arithmetic: the latest measured value, a rate of change you choose, and the result is a visible formula — not a number EIA published. Three kinds: one indicator, a share of another indicator, and two indicators crossing.") + "</p>" + ex("screen:simulate");
  h += simModeCard();
  if (state.sim.mode === "share") return h + viewSimShare();
  if (state.sim.mode === "cross") return h + viewSimCross();
  return h + viewSimLevel();
}

/* ---------------- 2. a share of another indicator ---------------- */
function viewSimShare() {
  var cty = state.sim.cty, num = state.sim.num, den = state.sim.den, horizon = state.sim.horizon;
  if (num === den) { state.sim.den = den === "gen" ? "tecons" : "gen"; den = state.sim.den; }
  var yb = simBaseYear(num, den, cty);
  if (yb === null) return note(t("المؤشران مش متاحين في نفس السنة لهذه الدولة.", "The two indicators are not available in the same year for this country."));
  var N0 = val(num, cty, yb), D0 = val(den, cty, yb);
  if (!D0) return note(t("المقام صفر في سنة الأساس.", "The denominator is zero in the base year."));
  var hn = histRate(num, cty), hd = histRate(den, cty);
  if (state.sim.rateN === null || state.sim.rateN === undefined) state.sim.rateN = hn ? hn.r : 0;
  if (state.sim.rateD === null || state.sim.rateD === undefined) state.sim.rateD = hd ? hd.r : 0;
  var rn = state.sim.rateN, rd = state.sim.rateD;
  var n = horizon - yb;
  var share0 = N0 / D0 * 100;
  var NH = N0 * Math.pow(1 + rn, n), DH = D0 * Math.pow(1 + rd, n);
  var shareH = DH ? NH / DH * 100 : null;

  var hist = [];
  years(den, cty).forEach(function (y) {
    if (y > yb || y < IND[num].y0) return;
    var a = val(num, cty, y), b = val(den, cty, y);
    if (a === null || b === null || !b) return;
    hist.push([y, a / b * 100]);
  });
  var proj = [];
  for (var y = yb; y <= horizon; y++) {
    var nn = N0 * Math.pow(1 + rn, y - yb), dd = D0 * Math.pow(1 + rd, y - yb);
    proj.push([y, dd ? nn / dd * 100 : null]);
  }
  var h = '<div class="card"><div class="controls">' +
    '<div class="ctl-h"><span class="ctl-i">▦</span>' + t("إعدادات الحصة", "Share settings") + "</div>" +
    '<div class="ctl-row">' + indPicker("simNum", t("البسط", "Numerator"), num) + indPicker("simDen", t("المقام", "Denominator"), den) +
    ctyPicker("simCty", t("الدولة", "Country"), cty) +
    '<div class="fld"><label for="simRateN">' + t("نمو البسط", "Numerator growth") + ' (%)</label><input id="simRateN" type="number" step="0.1" value="' + (rn * 100).toFixed(2) + '" style="width:110px"></div>' +
    '<div class="fld"><label for="simRateD">' + t("نمو المقام", "Denominator growth") + ' (%)</label><input id="simRateD" type="number" step="0.1" value="' + (rd * 100).toFixed(2) + '" style="width:110px"></div>' +
    hzPicker("simHz", t("لسنة", "Until"), horizon, yb) +
    "</div>" +
    '<div class="ctl-notes">' + ex("ctl:simshare") + ex("ctl:export") + "</div></div>" +
    '<div class="metric-pick"><span class="prov">' + nd(num) + " ÷ " + nd(den) + " · " + esc(t("سنة الأساس ", "base year ")) + nd(String(yb)) + " · " + esc(cname(cty)) + "</span></div>" +
    figs([[t("الحصة " + yb, "Share " + yb), share0 === null ? "—" : pct(share0, 1), "", t("مقاس", "measured") + " · " + yb],
          [t("الحصة " + horizon, "Share " + horizon), shareH === null ? "—" : pct(shareH, 1), "", t("إسقاط", "projection")],
          [t("التغير", "Change"), shareH === null ? "—" : sgn(shareH - share0, 1) + " " + t("نقطة", "pts"), "", yb + "→" + horizon],
          [t("البسط " + yb, "Numerator " + yb), fmt(N0, 1), esc(iunit(num)), t("مقاس", "measured")],
          [t("البسط " + horizon, "Numerator " + horizon), fmt(NH, 1), esc(iunit(num)), t("إسقاط", "projection")],
          [t("المقام " + horizon, "Denominator " + horizon), fmt(DH, 1), esc(iunit(den)), t("إسقاط", "projection")]]) + "</div>";

  var lines = [
    { label: t("مقاس", "Measured") + " · " + iname(num) + " ÷ " + iname(den), color: COLORS[0], pts: hist },
    { label: t("إسقاط", "Projection"), color: COLORS[2], pts: proj, dash: true }
  ];
  h += legend(lines) + svgLine(lines, { y0: IND[num].y0, y1: horizon, dec: 1, aria: t("حصة", "Share") }) +
    cap(t("الخط المتصل حصة محسوبة من أرقام منشورة؛ المتقطع حساب من المعدلين اللي في الخانتين.",
          "The solid line is a share computed from published figures; the dashed line is arithmetic from the two rates in the boxes.")) + ex("chart:simshare");

  h += '<div class="card"><h3>' + t("المعادلة", "The formula") + "</h3>" +
    formula("share(t) = N(" + yb + ") × (1 + rN)^(t − " + yb + ") ÷ [ D(" + yb + ") × (1 + rD)^(t − " + yb + ") ] × 100\n" +
      "N(" + yb + ") = " + fmt(N0, 3) + " " + iunit(num) + "   D(" + yb + ") = " + fmt(D0, 3) + " " + iunit(den) + "\n" +
      "rN = " + (rn * 100).toFixed(2) + "%   rD = " + (rd * 100).toFixed(2) + "%   t = " + horizon + "\n" +
      "share(" + horizon + ") = " + fmt(NH, 2) + " ÷ " + fmt(DH, 2) + " × 100 = " + (shareH === null ? "—" : shareH.toFixed(2)) + "%") +
    note(t("<b>افتراضات صريحة:</b> المعدلان ثابتان طول المدة، ومفيش تغير في تعريف المؤشرين، والبسط والمقام من نفس السنة. لو المقام نزل بسرعة، الحصة تطلع بسرعة من غير أي تغير في البسط.",
           "<b>Explicit assumptions:</b> both rates stay constant, the definitions do not change, and numerator and denominator come from the same year. If the denominator falls fast, the share rises fast without any change in the numerator."), "proj") + "</div>";

  var trows = [];
  for (var yy = yb; yy <= horizon; yy += 5) {
    var nn2 = N0 * Math.pow(1 + rn, yy - yb), dd2 = D0 * Math.pow(1 + rd, yy - yb);
    trows.push([String(yy), fmt(nn2, 2), fmt(dd2, 2), yy === yb ? { html: pct(share0, 2), cls: "num" } : { html: pct(dd2 ? nn2 / dd2 * 100 : null, 2), cls: "num" }]);
  }
  h += '<div class="card"><h3>' + t("القيم كل خمس سنين", "Values every five years") + "</h3>" +
    tbl([t("السنة", "Year"), t("البسط", "Numerator"), t("المقام", "Denominator"), t("الحصة", "Share")], trows) +
    cap(t("سنة الأساس " + yb + " مقاسة؛ باقي الصفوف حساب. عمود الحصة محسوب من العمودين اللي قبله.",
          "The base year " + yb + " is measured; the other rows are arithmetic. The share column is computed from the two columns before it.")) +
    '<div class="ctl-notes"><button type="button" class="dl" data-csv="sim">' + t("تنزيل الحساب CSV", "Download this calculation CSV") + "</button></div></div>";

  var target = state.sim.targetShare;
  if (target === null || target === undefined) target = shareH === null ? 0 : round(shareH, 1);
  var need = (N0 > 0 && target > 0 && n > 0 && DH) ? (Math.pow((target / 100) * DH / N0, 1 / n) - 1) : null;
  h += '<div class="card"><h3>' + t("بالعكس: إيه نمو البسط المطلوب لحصة معينة؟", "In reverse: what numerator growth reaches a given share?") + "</h3>" +
    '<div class="controls"><div class="ctl-row"><div class="fld"><label for="simTargetShare">' +
    t("الحصة المستهدفة سنة " + horizon, "Target share in " + horizon) + ' (%)</label><input id="simTargetShare" type="number" step="1" value="' + target + '" style="width:120px"></div></div></div>' +
    (need === null ? note(t("الهدف لازم يكون أكبر من صفر، والبسط في سنة الأساس موجب.", "The target must be above zero and the base numerator positive.")) :
      figs([[t("الهدف", "Target"), pct(target, 1), "", String(horizon)],
            [t("نمو البسط المطلوب", "Numerator growth needed"), sgn(need * 100, 2) + "%", t("سنوي", "per year"), t("عكسي", "reverse")],
            [t("المعدل في الخانة", "Rate in the box"), (rn * 100).toFixed(2) + "%", t("سنوي", "per year"), t("اختيارك", "your choice")],
            [t("المقام عند الأفق", "Denominator at horizon"), fmt(DH, 1), esc(iunit(den)), t("إسقاط", "projection")]]) +
      concl(t("لو الهدف " + pct(target, 1) + " سنة " + horizon + "، فالبسط لازم ينمو " + sgn(need * 100, 2) + "% سنوياً مقابل " + (rn * 100).toFixed(2) + "% في الخانة، والمقام بينمو " + (rd * 100).toFixed(2) + "%. الرقم محسوب من نفس المعادلة بالعكس، ومش معناه إن المعدل ده ممكن.",
        "If the target is " + pct(target, 1) + " in " + horizon + ", the numerator has to grow " + sgn(need * 100, 2) + "% a year against " + (rn * 100).toFixed(2) + "% in the box, while the denominator grows " + (rd * 100).toFixed(2) + "%. The figure comes from the same formula run backwards and does not mean that rate is achievable."))) + "</div>";
  return h;
}

/* ---------------- 3. two indicators crossing ---------------- */
function viewSimCross() {
  var cty = state.sim.cty, A = state.sim.indA, B = state.sim.indB, horizon = state.sim.horizon;
  if (A === B) { state.sim.indB = A === "oilcons" ? "oilprod" : "oilcons"; B = state.sim.indB; }
  var yb = simBaseYear(A, B, cty);
  if (yb === null) return note(t("المؤشران مش متاحين في نفس السنة لهذه الدولة.", "The two indicators are not available in the same year for this country."));
  var A0 = val(A, cty, yb), B0 = val(B, cty, yb);
  var ha = histRate(A, cty), hb = histRate(B, cty);
  if (state.sim.rateA === null || state.sim.rateA === undefined) state.sim.rateA = ha ? ha.r : 0;
  if (state.sim.rateB === null || state.sim.rateB === undefined) state.sim.rateB = hb ? hb.r : 0;
  var ra = state.sim.rateA, rb = state.sim.rateB;
  var sameUnit = IND[A].unit_en === IND[B].unit_en;
  function atA(y) { return A0 * Math.pow(1 + ra, y - yb); }
  function atB(y) { return B0 * Math.pow(1 + rb, y - yb); }
  var cross = null, prevSign = A0 - B0;
  for (var y = yb + 1; y <= horizon; y++) {
    var s = atA(y) - atB(y);
    if (prevSign !== 0 && s !== 0 && (prevSign > 0) !== (s > 0)) { cross = y; break; }
    prevSign = s;
  }
  /* the same test on the published years: a crossing that already happened is
     as relevant as a projected one, and the reader needs both */
  var measuredCross = [], prevM = null;
  years(A, cty).forEach(function (ym) {
    if (ym > yb) return;
    var a = val(A, cty, ym), b = val(B, cty, ym);
    if (a === null || b === null) { prevM = null; return; }
    var d = a - b;
    if (prevM !== null && d !== 0 && (prevM > 0) !== (d > 0)) measuredCross.push(ym);
    prevM = d;
  });
  var histA = [], histB = [];
  years(A, cty).forEach(function (yy) { if (yy <= yb && yy >= IND[A].y0) histA.push([yy, val(A, cty, yy)]); });
  years(B, cty).forEach(function (yy) { if (yy <= yb && yy >= IND[B].y0) histB.push([yy, val(B, cty, yy)]); });
  var projA = [], projB = [];
  for (var yy2 = yb; yy2 <= horizon; yy2++) { projA.push([yy2, atA(yy2)]); projB.push([yy2, atB(yy2)]); }

  var h = '<div class="card"><div class="controls">' +
    '<div class="ctl-h"><span class="ctl-i">▦</span>' + t("إعدادات التقاطع", "Crossing settings") + "</div>" +
    '<div class="ctl-row">' + indPicker("simIndA", t("المؤشر الأول", "First indicator"), A) + indPicker("simIndB", t("المؤشر الثاني", "Second indicator"), B) +
    ctyPicker("simCty", t("الدولة", "Country"), cty) +
    '<div class="fld"><label for="simRateA">' + t("نمو الأول", "First growth") + ' (%)</label><input id="simRateA" type="number" step="0.1" value="' + (ra * 100).toFixed(2) + '" style="width:110px"></div>' +
    '<div class="fld"><label for="simRateB">' + t("نمو الثاني", "Second growth") + ' (%)</label><input id="simRateB" type="number" step="0.1" value="' + (rb * 100).toFixed(2) + '" style="width:110px"></div>' +
    hzPicker("simHz", t("لسنة", "Until"), horizon, yb) + "</div>" +
    '<div class="ctl-notes">' + ex("ctl:simcross") + ex("ctl:export") + "</div></div>" +
    (sameUnit ? "" : note(t("<b>الوحدتان مختلفتان:</b> " + esc(iunit(A)) + " مقابل " + esc(iunit(B)) + ". التقاطع بين وحدتين مختلفتين مش له معنى؛ اختر مؤشرين بنفس الوحدة.",
      "<b>Different units:</b> " + esc(iunit(A)) + " against " + esc(iunit(B)) + ". A crossing between two different units means nothing; choose two indicators in the same unit."))) +
    figs([[t(A === "oilprod" ? "الأول " + yb : "الأول " + yb, "First " + yb), fmt(A0, 2), esc(iunit(A)), t("مقاس", "measured")],
          [t("الثاني " + yb, "Second " + yb), fmt(B0, 2), esc(iunit(B)), t("مقاس", "measured")],
          [t("الفرق " + yb, "Gap " + yb), sgn(A0 - B0, 2), esc(iunit(A)), t("محسوب", "computed")],
          [t("تقاطع في المقاس", "Crossing in the data"), measuredCross.length ? measuredCross[measuredCross.length - 1] + (measuredCross.length > 1 ? " (+" + (measuredCross.length - 1) + ")" : "") : t("لا يوجد", "none"), "", t("مقاس", "measured")],
          [t("تقاطع في الإسقاط", "Crossing in the projection"), cross ? String(cross) : t("لا يحدث", "none"), "", t("إسقاط", "projection")],
          [t("الأول " + horizon, "First " + horizon), fmt(atA(horizon), 2), esc(iunit(A)), t("إسقاط", "projection")],
          [t("الثاني " + horizon, "Second " + horizon), fmt(atB(horizon), 2), esc(iunit(B)), t("إسقاط", "projection")]]) + "</div>";

  var lines = [
    { label: iname(A) + " · " + t("مقاس", "measured"), color: COLORS[0], pts: histA },
    { label: iname(B) + " · " + t("مقاس", "measured"), color: COLORS[1], pts: histB },
    { label: iname(A) + " · " + t("إسقاط", "projection"), color: COLORS[0], pts: projA, dash: true },
    { label: iname(B) + " · " + t("إسقاط", "projection"), color: COLORS[1], pts: projB, dash: true }
  ];
  h += legend(lines) + svgLine(lines, { y0: Math.min(IND[A].y0, IND[B].y0), y1: horizon, dec: 1, aria: t("تقاطع", "Crossing") }) +
    cap(t("الخطوط المتصلة أرقام منشورة، والمتقطعة حساب من المعدلين. نقطة التقاطع هي أول سنة يقلب فيها الفرق إشارته.",
          "Solid lines are published figures; dashed lines are arithmetic from the two rates. The crossing is the first year the difference changes sign.")) + ex("chart:simcross");

  h += '<div class="card"><h3>' + t("المعادلة", "The formula") + "</h3>" +
    formula("A(t) = " + fmt(A0, 3) + " × (1 + " + (ra * 100).toFixed(2) + "%)^(t − " + yb + ")\n" +
      "B(t) = " + fmt(B0, 3) + " × (1 + " + (rb * 100).toFixed(2) + "%)^(t − " + yb + ")\n" +
      "crossing: A(t) − B(t) = 0\n" +
      (cross ? "A(" + cross + ") = " + fmt(atA(cross), 2) + " · B(" + cross + ") = " + fmt(atB(cross), 2) : "no crossing before " + horizon) +
      "\nmeasured crossings: " + (measuredCross.length ? measuredCross.join(", ") : "none")) +
    note(t("<b>افتراضات صريحة:</b> المعدلان ثابتان، ومفيش تغير في التعريف، والاتنين بنفس الوحدة. سنة الأساس " + yb + " مقاسة، وكل سنة بعدها حساب.",
           "<b>Explicit assumptions:</b> both rates stay constant, definitions do not change, and both series share a unit. The base year " + yb + " is measured; every year after it is arithmetic."), "proj") + "</div>";

  var trows = [];
  for (var y3 = yb; y3 <= horizon; y3 += 5) {
    trows.push([String(y3), fmt(atA(y3), 2), fmt(atB(y3), 2), sgn(atA(y3) - atB(y3), 2), y3 === yb ? t("مقاس", "measured") : t("إسقاط", "projection")]);
  }
  h += '<div class="card"><h3>' + t("القيم كل خمس سنين", "Values every five years") + "</h3>" +
    tbl([t("السنة", "Year"), iname(A), iname(B), t("الفرق", "Difference"), t("النوع", "Kind")], trows) +
    '<div class="ctl-notes"><button type="button" class="dl" data-csv="sim">' + t("تنزيل الحساب CSV", "Download this calculation CSV") + "</button></div></div>";

  var tYear = state.sim.targetYear;
  var optsT = [2030, 2035, 2040, 2045, 2050].filter(function (yy4) { return yy4 > yb; });
  if (optsT.indexOf(tYear) < 0) tYear = cross || optsT[0];
  var needA = (A0 > 0 && atB(tYear) > 0 && tYear > yb) ? (Math.pow(atB(tYear) / A0, 1 / (tYear - yb)) - 1) : null;
  h += '<div class="card"><h3>' + t("بالعكس: إيه نمو الأول المطلوب عشان يتقاطع مع الثاني في سنة معينة؟", "In reverse: what first-series growth crosses the second by a given year?") + "</h3>" +
    '<div class="controls"><div class="ctl-row"><div class="fld"><label for="simTargetYear">' +
    t("سنة التقاطع المستهدفة", "Target crossing year") + '</label><select id="simTargetYear">' +
    optsT.map(function (yy5) { return '<option value="' + yy5 + '"' + (yy5 === tYear ? " selected" : "") + ">" + yy5 + "</option>"; }).join("") + "</select></div></div></div>" +
    (needA === null ? note(t("محتاج قيمة موجبة للمؤشر الأول في سنة الأساس.", "The first indicator needs a positive base value.")) :
      figs([[t("السنة المستهدفة", "Target year"), String(tYear), "", t("اختيارك", "your choice")],
            [t("الثاني عندها", "Second there"), fmt(atB(tYear), 2), esc(iunit(B)), t("إسقاط", "projection")],
            [t("نمو الأول المطلوب", "First growth needed"), sgn(needA * 100, 2) + "%", t("سنوي", "per year"), t("عكسي", "reverse")],
            [t("المعدل في الخانة", "Rate in the box"), (ra * 100).toFixed(2) + "%", t("سنوي", "per year"), t("اختيارك", "your choice")]]) +
      concl(t("عشان يتقاطع المؤشران سنة " + tYear + "، لازم الأول ينمو " + sgn(needA * 100, 2) + "% سنوياً من " + yb + "، مقابل " + (ra * 100).toFixed(2) + "% في الخانة. الحساب رياضي، ومش بيقول إن المعدل ده ممكن.",
        "For the two to cross in " + tYear + ", the first has to grow " + sgn(needA * 100, 2) + "% a year from " + yb + ", against " + (ra * 100).toFixed(2) + "% in the box. The calculation is arithmetic and does not say that rate is achievable."))) + "</div>";
  return h;
}
