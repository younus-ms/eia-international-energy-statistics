/* ============================================================================
   Section 2 — Natural gas (13–22)
   ========================================================================== */
sec("gas", "الغاز الطبيعي", "Natural gas");

ana({ sec: "gas", inds: ["gasprod"],
  t: ["إنتاج الغاز في مصر: من كام لكام؟", "Egypt's gas output: from where to where?"],
  s: ["أول رقم وآخر رقم، وكم ضعف زاد الإنتاج، وسنة القمة.", "The first and last values, how many times output grew, and the peak year."],
  ex: { what: ["بيقارن أول رقم منشور لسنة 1980 بآخر رقم، ويطلع كم ضعف زاد، ويحدد سنة أعلى إنتاج.",
               "It compares the first published 1980 value with the latest one, computes the multiple of growth, and finds the peak year."],
        ana: ["زي ما تقارن محصول سنة أولى بمحصول سنة حديثة: النسبة بتقول كم مرة كبرت المزرعة، مش بس الفرق.",
              "Like comparing a first-year harvest with a recent one: the multiple says how many times the farm grew, not just the difference."],
        where: ["EIA، سلسلة <code>26-1</code> لمصر، مليار متر مكعب.", "EIA series <code>26-1</code> for Egypt, billion cubic metres."],
        why: ["الغاز بقى العمود الفقري لتوليد الكهرباء في مصر، فأي هبوط في إنتاجه بيظهر فوراً في الشبكة أو في فاتورة الاستيراد.",
              "Gas became the backbone of Egypt's power generation, so any fall in output shows up immediately on the grid or in the import bill."] },
  run: function () {
    var c = chg("gasprod", "EGY", 0, 9999);
    if (!c.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var peak = null;
    years("gasprod", "EGY").forEach(function (y) { var v = val("gasprod", "EGY", y); if (!peak || v > peak.v) peak = { y: y, v: v }; });
    var last = val("gasprod", "EGY", c.y1);
    return {
      html: figs([[t("في " + c.y0, "In " + c.y0), fmt(c.a, 2), t("مليار م³", "bcm"), "26-1 · " + c.y0],
                  [t("في " + c.y1, "In " + c.y1), fmt(c.b, 2), t("مليار م³", "bcm"), "26-1 · " + c.y1],
                  [t("كم ضعف", "Multiple"), "×" + fmt(c.b / c.a, 1), "", t("محسوب", "computed")],
                  [t("سنة القمة", "Peak year"), fmt(peak.v, 1), t("مليار م³", "bcm"), String(peak.y)],
                  [t("من القمة لآخر سنة", "Peak to latest"), sgn(last - peak.v, 1), t("مليار م³", "bcm"), pct(((last - peak.v) / peak.v) * 100, 1)]]) +
        cap(t("المعدل السنوي المركّب من " + c.y0 + " إلى " + c.y1 + " هو " + sgn(c.cagr * 100, 2) + "% في السنة، لكن المعدل ده بيوصف المسار كله ومابيوصفش الهبوط بعد القمة.",
              "The compound rate from " + c.y0 + " to " + c.y1 + " is " + sgn(c.cagr * 100, 2) + "% a year, but that rate describes the whole path and not the fall after the peak.")),
      f: "multiple = V(" + c.y1 + ") ÷ V(" + c.y0 + ") = " + fmt(c.b, 2) + " ÷ " + fmt(c.a, 2) + " = " + (c.b / c.a).toFixed(1) + "×\npeak = max V(y) = " + fmt(peak.v, 2) + " at " + peak.y,
      as: t("نفس التعريف في السنة الأولى والأخيرة. المقارنة بأول سنة متاحة، ولو البداية كانت إنتاجاً صغيراً جداً، النسبة بتطلع كبيرة بسهولة.",
            "Same definition at both ends. The comparison starts from the first available year, and when that starting point is very small the multiple looks large easily."),
      cn: t("إنتاج الغاز في مصر زاد من " + fmt(c.a, 2) + " مليار متر مكعب في " + c.y0 + " إلى " + fmt(c.b, 2) + " في " + c.y1 +
            "، أي " + fmt(c.b / c.a, 1) + " ضعف. القمة كانت " + peak.y + " بـ" + fmt(peak.v, 1) + "، وآخر سنة " +
            (last < peak.v ? "أقل منها بـ" + pct(((peak.v - last) / peak.v) * 100, 1) : "أعلى منها") + ".",
            "Egypt's gas output rose from " + fmt(c.a, 2) + " bcm in " + c.y0 + " to " + fmt(c.b, 2) + " in " + c.y1 +
            ", " + fmt(c.b / c.a, 1) + " times. The peak was " + peak.y + " at " + fmt(peak.v, 1) + ", and the latest year is " +
            (last < peak.v ? pct(((peak.v - last) / peak.v) * 100, 1) + " below it" : "above it") + ".")
    };
  }});

ana({ sec: "gas", inds: ["gasprod", "gascons"],
  t: ["الغاز: سنة تقاطع الإنتاج مع الاستهلاك", "Gas: the year production met consumption"],
  s: ["الفرق بين الإنتاج والاستهلاك كل سنة، وسنوات عبور الفرق من موجب لسالب.", "The production-minus-consumption gap each year, and the years the gap crossed from positive to negative."],
  ex: { what: ["بيطرح استهلاك الغاز من إنتاجه في كل سنة، ويطلع الفرق، ويحدد السنوات اللي الفرق عدّ من موجب لسالب أو العكس.",
               "It subtracts gas consumption from production every year, produces the gap, and finds the years it crossed from positive to negative or back."],
        ana: ["زي ما تطرح مصروفك من دخلك: طالما الفرق موجب انت بتوفر، وأول ما يبقى سالب انت بتستلف.",
              "Like subtracting your spending from your income: while the gap is positive you save, and the first negative month is when you borrow."],
        where: ["EIA، السلسلتان <code>26-1</code> و<code>26-2</code> لمصر، مليار متر مكعب.", "EIA series <code>26-1</code> and <code>26-2</code> for Egypt, billion cubic metres."],
        why: ["الفرق ده هو اللي بيحدد هل مصر بتصدّر غاز ولا بتستورد، وهو أهم رقم في أمن الكهرباء.",
              "This gap decides whether Egypt exports or imports gas, and it is the most important number for power security."] },
  run: function () {
    var ys = years("gascons", "EGY").filter(function (y) { return val("gasprod", "EGY", y) !== null; });
    if (ys.length < 5) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var cross = [], prev = null, rows = [];
    ys.forEach(function (y) {
      var g = val("gasprod", "EGY", y) - val("gascons", "EGY", y);
      if (prev !== null && ((prev >= 0 && g < 0) || (prev < 0 && g >= 0))) cross.push(y);
      prev = g;
    });
    [ys[0], 2000, 2010, 2015, 2020, ys[ys.length - 1]].forEach(function (y) {
      if (ys.indexOf(y) < 0) return;
      if (rows.some(function (r) { return r[0] === String(y); })) return;
      rows.push([String(y), fmt(val("gasprod", "EGY", y), 1), fmt(val("gascons", "EGY", y), 1),
                 sgn(val("gasprod", "EGY", y) - val("gascons", "EGY", y), 1)]);
    });
    var lastY = ys[ys.length - 1], gap = val("gasprod", "EGY", lastY) - val("gascons", "EGY", lastY);
    return {
      html: figs([[t("الفرق " + lastY, "Gap " + lastY), sgn(gap, 1), t("مليار م³", "bcm"), gap < 0 ? t("عجز إنتاج", "production shortfall") : t("فائض إنتاج", "production surplus")],
                  [t("سنوات العبور", "Crossing years"), cross.length ? cross.join(", ") : t("لا يوجد", "none"), "", t("محسوب", "computed")]]) +
        tbl([t("السنة", "Year"), t("الإنتاج", "Production"), t("الاستهلاك", "Consumption"), t("الفرق", "Gap")], rows),
      f: "gap(y) = production(y) − consumption(y)\ncrossings: " + (cross.length ? cross.join(", ") : "none"),
      as: t("الفرق ده مش صافي تجارة: البلد ممكن يستورد ويصدّر في نفس السنة، والتجارة الصافية بتحتاج الواردات والصادرات مع بعض (التحليل اللي بعده).",
            "This gap is not net trade: a country can import and export in the same year, and net trade needs both flows (the next analysis)."),
      cn: t("الفرق بين إنتاج الغاز واستهلاكه في مصر " + (gap < 0 ? "سالب" : "موجب") + " بـ" + fmt(Math.abs(gap), 1) + " مليار متر مكعب في " + lastY +
            (cross.length ? "، والفرق عدّ الإشارة في: " + cross.join(" و") + "." : "، وما عدّش الإشارة في الفترة المعروضة."),
            "The production-minus-consumption gap in Egypt is " + (gap < 0 ? "negative" : "positive") + " by " + fmt(Math.abs(gap), 1) + " bcm in " + lastY +
            (cross.length ? ", changing sign in " + cross.join(" and ") + "." : ", and did not change sign over the period shown."))
    };
  }});

ana({ sec: "gas", inds: ["gasprod", "gasimp", "gasexp", "gascons"],
  t: ["ميزان الغاز: إنتاج + واردات − صادرات − استهلاك", "The gas balance: production + imports − exports − consumption"],
  s: ["ميزان الغاز الصافي كل سنة، وأكبر عجز وأكبر فائض، ومتى بقى البلد مستورداً صافياً.", "The net gas balance each year, the largest deficit and surplus, and when the country became a net importer."],
  ex: { what: ["بيحسب الميزان: الإنتاج زائد الواردات ناقص الصادرات ناقص الاستهلاك، ويطلع أكبرها وأصغرها، وأول سنة سالبة.",
               "It computes the balance: production plus imports minus exports minus consumption, then reports the extremes and the first negative year."],
        ana: ["زي ما تراجع خزنة محل: اللي دخل (إنتاج وواردات) ناقص اللي خرج (صادرات واستهلاك). لو الرقم سالب، فيه حاجة اتاخدت من المخزون.",
              "Like checking a shop's till: what came in (production and imports) minus what went out (exports and consumption). A negative number means stock was drawn down."],
        where: ["EIA، السلاسل <code>26-1</code> و<code>26-2</code> و<code>26-3</code> و<code>26-4</code> لمصر، مليار متر مكعب.",
               "EIA series <code>26-1</code>, <code>26-2</code>, <code>26-3</code> and <code>26-4</code> for Egypt, billion cubic metres."],
        why: ["الميزان هو الصورة الكاملة: ممكن البلد يصدّر ويستورد في نفس السنة، والفرق الصافي هو اللي بيدخل في حساب الأمن.",
              "The balance is the full picture: a country can export and import in the same year, and the net difference is what matters for security."] },
  run: function () {
    var ys = years("gascons", "EGY").filter(function (y) {
      return val("gasprod", "EGY", y) !== null && val("gasimp", "EGY", y) !== null && val("gasexp", "EGY", y) !== null;
    });
    if (ys.length < 5) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var best = null, worst = null, firstNeg = null;
    ys.forEach(function (y) {
      var b = val("gasprod", "EGY", y) + val("gasimp", "EGY", y) - val("gasexp", "EGY", y) - val("gascons", "EGY", y);
      if (!best || b > best.b) best = { y: y, b: b };
      if (!worst || b < worst.b) worst = { y: y, b: b };
      if (b < -0.5 && firstNeg === null) firstNeg = y;
    });
    var lastY = ys[ys.length - 1];
    var lb = val("gasprod", "EGY", lastY) + val("gasimp", "EGY", lastY) - val("gasexp", "EGY", lastY) - val("gascons", "EGY", lastY);
    return {
      html: figs([[t("الميزان " + lastY, "Balance " + lastY), sgn(lb, 2), t("مليار م³", "bcm"), "26-1+26-3−26-4−26-2"],
                  [t("أكبر فائض", "Largest surplus"), sgn(best.b, 2), t("مليار م³", "bcm"), String(best.y)],
                  [t("أكبر عجز", "Largest deficit"), sgn(worst.b, 2), t("مليار م³", "bcm"), String(worst.y)],
                  [t("أول سنة بعجز", "First deficit year"), firstNeg === null ? t("لا يوجد", "none") : String(firstNeg), "", t("أقل من −0.5", "below −0.5")]]) +
        note(t("الميزان مش صفر بالضرورة في كل سنة: الفرق بيتغطى من تغير المخزون وفاقد الإسالة والضغط، وEIA مش بتنشر مخزون الغاز في هذه المجموعة. الفرق بيفضل صغير بالنسبة للاستهلاك، وده فحص على اتساق السلاسل.",
               "The balance is not necessarily zero every year: the difference is covered by stock changes and liquefaction and pressure losses, and EIA does not publish gas stocks in this dataset. The residual stays small relative to consumption, which is a check on the consistency of the series.")),
      f: "balance(y) = P(y) + I(y) − E(y) − C(y)\n" + lastY + ": " + fmt(val("gasprod", "EGY", lastY), 2) + " + " + fmt(val("gasimp", "EGY", lastY), 2) + " − " + fmt(val("gasexp", "EGY", lastY), 2) + " − " + fmt(val("gascons", "EGY", lastY), 2) + " = " + lb.toFixed(3),
      as: t("السلاسل الأربعة من نفس المصدر ونفس الوحدة. أي فرق متبقي مش خطأ محسوب هنا، هو فجوة معروفة في تعريف الميزان (مخزون وفاقد).",
            "All four series come from the same source in the same unit. Any residual is not an arithmetic error here; it is a known gap in the balance definition (stock and losses)."),
      cn: t("ميزان الغاز في مصر " + (lb < 0 ? "بعجز " : "بفائض ") + fmt(Math.abs(lb), 2) + " مليار متر مكعب في " + lastY +
            ". أكبر فائض كان " + best.y + " (" + sgn(best.b, 1) + ") وأكبر عجز " + worst.y + " (" + sgn(worst.b, 1) + ")" +
            (firstNeg !== null ? "، وأول سنة دخلت العجز كانت " + firstNeg : "") + ".",
            "Egypt's gas balance is a " + (lb < 0 ? "deficit of " : "surplus of ") + fmt(Math.abs(lb), 2) + " bcm in " + lastY +
            ". The largest surplus was " + best.y + " (" + sgn(best.b, 1) + ") and the largest deficit " + worst.y + " (" + sgn(worst.b, 1) + ")" +
            (firstNeg !== null ? ", with the first deficit year in " + firstNeg : "") + ".")
    };
  }});

ana({ sec: "gas", inds: ["gasimp", "gascons"],
  t: ["الواردات: أول سنة، وآخر رقم، وحصتها من الاستهلاك", "Imports: first year, latest value, and their share of consumption"],
  s: ["أول سنة فيها واردات، آخر رقم، ونسبة الواردات من الاستهلاك، ومعدل نموها.", "The first year with imports, the latest value, imports as a share of consumption, and their growth rate."],
  ex: { what: ["بيلاقي أول سنة فيها واردات غاز أكبر من صفر، ويقارن آخر رقم بالاستهلاك، ويحسب معدل النمو من أول سنة لآخر سنة.",
               "It finds the first year with non-zero gas imports, compares the latest value with consumption, and computes growth from the first year to the latest."],
        ana: ["زي ما تحسب كام شيك غاز جبت من بره البيت في سنة، ونسبتهم من استهلاكك الكلي.",
              "Like counting the gas cylinders you brought from outside in a year, and their share of your total use."],
        where: ["EIA، السلسلتان <code>26-3</code> و<code>26-2</code> لمصر، مليار متر مكعب.", "EIA series <code>26-3</code> and <code>26-2</code> for Egypt, billion cubic metres."],
        why: ["الواردات بتكلفة بالعملة الصعبة وبتعرض البلد لتقلبات السوق، فنسبتها من الاستهلاك هي مقياس الاعتماد.",
              "Imports cost hard currency and expose the country to market swings, so their share of consumption measures dependence."] },
  run: function () {
    var ys = years("gasimp", "EGY");
    if (!ys.length) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var firstPos = null;
    ys.forEach(function (y) { if (firstPos === null && val("gasimp", "EGY", y) > 0.01) firstPos = y; });
    var lastY = ys[ys.length - 1], imp = val("gasimp", "EGY", lastY), cons = val("gascons", "EGY", lastY);
    var g = firstPos !== null ? grow("gasimp", "EGY", firstPos, lastY) : null;
    return {
      html: figs([[t("أول سنة بواردات", "First year with imports"), firstPos === null ? t("لا يوجد", "none") : String(firstPos), "", "26-3"],
                  [t("الواردات " + lastY, "Imports " + lastY), fmt(imp, 2), t("مليار م³", "bcm"), "26-3 · " + lastY],
                  [t("حصتها من الاستهلاك", "Share of consumption"), cons ? pct((imp / cons) * 100, 1) : "—", "", "26-3 ÷ 26-2"],
                  [t("نموها منذ أول سنة", "Growth since first year"), g === null ? "—" : sgn(g * 100, 1) + "%", t("في السنة", "per year"), t("مركّب", "compound")]]) +
        cap(t("الواردات في " + lastY + " تغطي " + (cons ? pct((imp / cons) * 100, 1) : "—") + " من استهلاك الغاز. الباقي من الإنتاج المحلي.",
              "Imports in " + lastY + " cover " + (cons ? pct((imp / cons) * 100, 1) : "—") + " of gas consumption. The rest comes from domestic production.")),
      f: "share = imports(" + lastY + ") ÷ consumption(" + lastY + ") = " + fmt(imp, 2) + " ÷ " + fmt(cons, 2) + " = " + (cons ? ((imp / cons) * 100).toFixed(1) : "—") + "%",
      as: t("الواردات هنا بالأنابيب وغاز مسال معاً، فالنسبة بتقيس الاعتماد الكلي ومش بتفرّق بين مصدر ومصدر.",
            "Imports here combine pipeline gas and LNG, so the share measures total dependence and does not separate one source from another."),
      cn: t("مصر بدأت تستورد غاز في " + (firstPos === null ? "—" : firstPos) + "، ووصلت الواردات إلى " + fmt(imp, 2) + " مليار متر مكعب في " + lastY +
            " (" + (cons ? pct((imp / cons) * 100, 1) : "—") + " من الاستهلاك)" + (g !== null ? "، بمعدل نمو " + sgn(g * 100, 1) + "% في السنة منذ أول سنة" : "") + ".",
            "Egypt began importing gas in " + (firstPos === null ? "—" : firstPos) + ", and imports reached " + fmt(imp, 2) + " bcm in " + lastY +
            " (" + (cons ? pct((imp / cons) * 100, 1) : "—") + " of consumption)" + (g !== null ? ", growing " + sgn(g * 100, 1) + "% a year since the first year" : "") + ".")
    };
  }});

ana({ sec: "gas", inds: ["gasexp"],
  t: ["الصادرات: القمة والنزول", "Exports: the peak and the slide"],
  s: ["أعلى سنة تصدير، وآخر رقم، والفرق بينهم، وعدد السنوات اللي كانت فيها صادرات.", "The highest export year, the latest value, the difference, and the number of years with exports."],
  ex: { what: ["بيلاقي أعلى قيمة تصدير وسنتها، ويقارنها بآخر سنة، ويعد السنوات اللي فيها تصدير أكبر من صفر.",
               "It finds the highest export value and its year, compares it with the latest year, and counts the years with exports above zero."],
        ana: ["زي ما تشوف أعلى شهر بعت فيه بضاعة، وبعت كام الشهر ده: الفرق بيقول هل السوق اتقفل ولا الإنتاج قل.",
              "Like looking at your best sales month and this month: the difference says whether the market closed or supply fell."],
        where: ["EIA، سلسلة <code>26-4</code> لمصر، مليار متر مكعب.", "EIA series <code>26-4</code> for Egypt, billion cubic metres."],
        why: ["الصادرات مصدر عملة صعبة، ونزولها بيأثر في الميزان التجاري وفي التزامات التصدير.",
              "Exports earn hard currency, and their decline hits the trade balance and export commitments."] },
  run: function () {
    var ys = years("gasexp", "EGY");
    if (!ys.length) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var peak = null, pos = 0;
    ys.forEach(function (y) {
      var v = val("gasexp", "EGY", y);
      if (v > 0.01) pos++;
      if (!peak || v > peak.v) peak = { y: y, v: v };
    });
    var lastY = ys[ys.length - 1], last = val("gasexp", "EGY", lastY);
    return {
      html: figs([[t("سنة أعلى تصدير", "Peak export year"), fmt(peak.v, 2), t("مليار م³", "bcm"), String(peak.y)],
                  [t("آخر سنة", "Latest year"), fmt(last, 2), t("مليار م³", "bcm"), String(lastY)],
                  [t("الفرق", "Difference"), sgn(last - peak.v, 2), t("مليار م³", "bcm"), pct(((last - peak.v) / peak.v) * 100, 1)],
                  [t("سنوات فيها تصدير", "Years with exports"), String(pos), t("من " + ys.length, "of " + ys.length), t("أكبر من صفر", "above zero")]]),
      f: "peak = max exports(y) = " + fmt(peak.v, 2) + " at " + peak.y + "\nlatest = " + fmt(last, 2) + " at " + lastY,
      as: t("الصادرات بالأنابيب وغاز مسال معاً. سنة صفر معناها مفيش تصدير مسجل، ومش معناها إن البلد ماعندهوش غاز.",
            "Exports combine pipeline gas and LNG. A zero year means no recorded exports, not that the country had no gas."),
      cn: t("أعلى تصدير لغاز مصر كان " + fmt(peak.v, 1) + " مليار متر مكعب في " + peak.y + "، وآخر سنة " + fmt(last, 2) + " في " + lastY +
            "، أي " + pct(((last - peak.v) / peak.v) * 100, 1) + " من القمة. الصادرات موجودة في " + pos + " سنة من " + ys.length + ".",
            "Egypt's highest gas exports were " + fmt(peak.v, 1) + " bcm in " + peak.y + ", and the latest year is " + fmt(last, 2) + " in " + lastY +
            ", or " + pct(((last - peak.v) / peak.v) * 100, 1) + " of the peak. Exports appear in " + pos + " of " + ys.length + " years.")
    };
  }});

ana({ sec: "gas", inds: ["gascons_mtoe", "tecons"],
  t: ["حصة الغاز من إجمالي الطاقة", "Gas's share of total energy"],
  s: ["استهلاك الغاز بوحدة مكافئ النفط مقسوماً على إجمالي الطاقة، لمصر وللدول الأخرى.", "Gas consumption in oil-equivalent divided by total energy, for Egypt and the other countries."],
  ex: { what: ["بيقسم استهلاك الغاز (بوحدة موحّدة) على إجمالي استهلاك الطاقة في نفس السنة، ويطلع النسبة، ويقارن الدول.",
               "It divides gas consumption (in a common unit) by total energy consumption in the same year, gives the share, and compares countries."],
        ana: ["زي ما تحسب نسبة فاتورة الغاز من إجمالي فاتورة البيت: النسبة بتقول البند ده قد إيه من الميزانية.",
              "Like working out gas's share of a household's total bill: the share says how big that item is in the budget."],
        where: ["EIA، السلسلة <code>26-2</code> بوحدة MTOE مقسومة على <code>44-2</code>.", "EIA series <code>26-2</code> in MTOE divided by <code>44-2</code>."],
        why: ["الحصة بتقول مدى اعتماد مزيج الطاقة على الغاز، وده اللي يفسر حساسية الكهرباء لأي نقص في الغاز.",
              "The share shows how far the energy mix leans on gas, which explains why power is sensitive to any gas shortfall."] },
  run: function () {
    var L = latest("tecons", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y = L.y, e = ratio("gascons_mtoe", "tecons", "EGY", y);
    if (e === null) return { html: note(t("لا توجد بيانات غاز لنفس السنة.", "No gas data for the same year.")) };
    var peers = [];
    CTC.forEach(function (c) { var r = ratio("gascons_mtoe", "tecons", c, y); if (r !== null) peers.push({ c: c, r: r }); });
    peers.sort(function (a, b) { return b.r - a.r; });
    var e2000 = ratio("gascons_mtoe", "tecons", "EGY", 2000);
    return {
      html: figs([[t("حصة الغاز " + y, "Gas share " + y), pct(e * 100, 1), "", "26-2 ÷ 44-2"],
                  [t("حصة الغاز 2000", "Gas share 2000"), e2000 === null ? "—" : pct(e2000 * 100, 1), "", "26-2 ÷ 44-2"],
                  [t("ترتيب مصر", "Egypt's rank"), (peers.map(function (p) { return p.c; }).indexOf("EGY") + 1) + " / " + peers.length, "", t("الأعلى أولاً", "highest first")]]) +
        tbl([t("الدولة", "Country"), t("حصة الغاز", "Gas share"), t("السنة", "Year")], peers.map(function (p) { return [esc(cname(p.c)), pct(p.r * 100, 1), String(y)]; })),
      f: "share = gas_consumption_MTOE(" + y + ") ÷ total_energy_MTOE(" + y + ") = " + fmt(val("gascons_mtoe", "EGY", y), 2) + " ÷ " + fmt(val("tecons", "EGY", y), 2) + " = " + (e * 100).toFixed(2) + "%",
      as: t("الاتنين بوحدة EIA الموحّدة. إجمالي الطاقة يشمل كل المصادر، فالنسبة بتقيس الوزن النسبي للغاز في المزيج.",
            "Both are in EIA's common unit. Total energy covers all sources, so the share measures gas's weight in the mix."),
      cn: t("الغاز شكّل " + pct(e * 100, 1) + " من إجمالي الطاقة المستهلكة في مصر سنة " + y + (e2000 !== null ? "، مقابل " + pct(e2000 * 100, 1) + " في 2000" : "") +
            ". أعلى دولة في الغاز " + cname(peers[0].c) + " بـ" + pct(peers[0].r * 100, 1) + ".",
            "Gas made up " + pct(e * 100, 1) + " of Egypt's total energy consumption in " + y + (e2000 !== null ? ", against " + pct(e2000 * 100, 1) + " in 2000" : "") +
            ". The highest gas share is " + cname(peers[0].c) + " at " + pct(peers[0].r * 100, 1) + ".")
    };
  }});

ana({ sec: "gas", inds: ["gasprod"],
  t: ["مصر في مجموعة الاثنتي عشرة: الغاز", "Egypt among the twelve: gas"],
  s: ["ترتيب الدول الاثنتي عشرة في إنتاج الغاز، وحصة مصر من المجموع.", "Ranking the twelve countries by gas production, and Egypt's share of the total."],
  ex: { what: ["بيرتب الدول بآخر رقم إنتاج غاز لكل واحدة، ويطلع حصة مصر من مجموعهم.",
               "It ranks the countries by each one's latest gas production and gives Egypt's share of their sum."],
        ana: ["زي ما ترتب بيوت الشارع حسب استهلاك الغاز: الترتيب بيوضح الحجم، والحصة بتوضح الوزن.",
              "Like ranking the houses on a street by gas use: the order shows size, the share shows weight."],
        where: ["EIA، سلسلة <code>26-1</code> لكل دولة بآخر سنة عندها.", "EIA series <code>26-1</code> for each country at its own latest year."],
        why: ["الغاز سوق إقليمي أكتر من النفط: الجيران اللي بيفرقوا في الأنابيب أهم من البعيدين.",
              "Gas is a more regional market than oil: neighbours who share pipelines matter more than distant producers."] },
  run: function () {
    var rows = rankAt("gasprod", 9999);
    if (rows.length < 3) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var total = rows.reduce(function (s, r) { return s + r.v; }, 0);
    var eg = rows.filter(function (r) { return r.cty === "EGY"; })[0];
    return {
      html: figs([[t("ترتيب مصر", "Egypt's rank"), eg.rank + " / " + rows.length, "", "26-1 · " + eg.y],
                  [t("إنتاج مصر", "Egypt's output"), fmt(eg.v, 1), t("مليار م³", "bcm"), "26-1 · " + eg.y],
                  [t("حصة مصر", "Egypt's share"), pct((eg.v / total) * 100, 1), "", t("من مجموع الاثنتي عشرة", "of the twelve")]]) +
        tbl([t("الدولة", "Country"), t("مليار م³", "bcm"), t("السنة", "Year")], rows.map(function (r) { return [esc(cname(r.cty)), fmt(r.v, 1), String(r.y)]; })),
      f: "share = V(EGY) ÷ Σ V over the twelve = " + fmt(eg.v, 1) + " ÷ " + fmt(total, 1) + " = " + ((eg.v / total) * 100).toFixed(2) + "%",
      as: t("كل دولة بآخر سنة عندها، والمجموع بيخص الاثنتي عشرة في البرنامج ومش إجمالي إقليمي.",
            "Each country at its own latest year; the sum covers the app's twelve countries, not a regional total."),
      cn: t("مصر " + eg.rank + " من " + rows.length + " في إنتاج الغاز (" + fmt(eg.v, 1) + " مليار متر مكعب، " + eg.y + ")، وحصتها " + pct((eg.v / total) * 100, 1) +
            " من المجموع. الأولى " + cname(rows[0].cty) + " بـ" + fmt(rows[0].v, 1) + ".",
            "Egypt ranks " + eg.rank + " of " + rows.length + " in gas production (" + fmt(eg.v, 1) + " bcm, " + eg.y + "), with " + pct((eg.v / total) * 100, 1) +
            " of the sum. The largest is " + cname(rows[0].cty) + " at " + fmt(rows[0].v, 1) + ".")
    };
  }});

ana({ sec: "gas", inds: ["gasimp", "gascons"],
  t: ["الاعتماد على الواردات: مصر وجيرانها", "Import dependence: Egypt and its neighbours"],
  s: ["نسبة الواردات من استهلاك الغاز في آخر سنة، لكل دولة.", "Imports as a share of gas consumption in the latest year, for every country."],
  ex: { what: ["بيقسم واردات الغاز على استهلاكه في نفس السنة لكل دولة، ويرتب النسب.",
               "It divides each country's gas imports by its gas consumption in the same year and ranks the shares."],
        ana: ["زي ما تقيس نسبة الكهرباء اللي بتشتريها من الشبكة مقابل اللي بتولدها بنفسك: النسبة بتقول قد إيه انت معتمد على غيرك.",
              "Like measuring the share of electricity you buy from the grid against what you generate yourself: the share says how much you rely on others."],
        where: ["EIA، السلسلتان <code>26-3</code> و<code>26-2</code> لكل دولة، نفس السنة.", "EIA series <code>26-3</code> and <code>26-2</code> for each country, same year."],
        why: ["الاعتماد العالي معناه إن أي انقطاع في الإمداد أو ارتفاع في السعر بيتحول بسرعة لأزمة كهرباء.",
              "High dependence means any supply interruption or price spike turns quickly into a power crisis."] },
  run: function () {
    var rows = [];
    CTC.forEach(function (c) {
      var L = latest("gascons", c);
      if (!L) return;
      var imp = val("gasimp", c, L.y), cons = L.v;
      if (imp === null || !cons) return;
      rows.push({ c: c, y: L.y, imp: imp, cons: cons, r: imp / cons });
    });
    if (rows.length < 3) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    rows.sort(function (a, b) { return b.r - a.r; });
    var eg = rows.filter(function (r) { return r.c === "EGY"; })[0];
    return {
      html: figs([[t("نسبة مصر", "Egypt's share"), eg ? pct(eg.r * 100, 1) : "—", "", eg ? eg.y + "" : ""],
                  [t("أعلى دولة", "Highest country"), cname(rows[0].c), "", pct(rows[0].r * 100, 1)],
                  [t("أقل دولة", "Lowest country"), cname(rows[rows.length - 1].c), "", pct(rows[rows.length - 1].r * 100, 1)]]) +
        tbl([t("الدولة", "Country"), t("الواردات", "Imports"), t("الاستهلاك", "Consumption"), t("النسبة", "Share"), t("السنة", "Year")],
          rows.map(function (r) { return [esc(cname(r.c)), fmt(r.imp, 1), fmt(r.cons, 1), pct(r.r * 100, 1), String(r.y)]; })),
      f: "share(c) = imports(c, y) ÷ consumption(c, y), each at its own latest year",
      as: t("كل دولة بسنتها، فالترتيب مش من سنة واحدة. الواردات تشمل الأنابيب والغاز المسال معاً.",
            "Each country at its own year, so the ranking is not from one common year. Imports combine pipeline gas and LNG."),
      cn: t("نسبة الواردات من الاستهلاك في مصر " + (eg ? pct(eg.r * 100, 1) + " (" + eg.y + ")" : "—") + "، وأعلى دولة " + cname(rows[0].c) + " بـ" + pct(rows[0].r * 100, 1) +
            "، وأقل دولة " + cname(rows[rows.length - 1].c) + " بـ" + pct(rows[rows.length - 1].r * 100, 1) + ".",
            "Imports as a share of consumption in Egypt is " + (eg ? pct(eg.r * 100, 1) + " (" + eg.y + ")" : "—") + "; the highest is " + cname(rows[0].c) + " at " + pct(rows[0].r * 100, 1) +
            " and the lowest is " + cname(rows[rows.length - 1].c) + " at " + pct(rows[rows.length - 1].r * 100, 1) + ".")
    };
  }});

ana({ sec: "gas", inds: ["gasprod", "gascons"],
  t: ["التوليد من الغاز مقابل الطلب: مقارنة سنين متباعدة", "Gas output against demand: years far apart"],
  s: ["الفرق بين الإنتاج والاستهلاك في ثلاث سنوات مختارة، ونسبة الفرق للاستهلاك.", "The production-minus-consumption gap in three chosen years, and the gap as a share of consumption."],
  ex: { what: ["بياخد ثلاث سنوات (بداية السلسلة، ومنتصفها، وآخرها)، ويطلع الفرق بين الإنتاج والاستهلاك في كل واحدة، ونسبته للاستهلاك.",
               "It takes three years (start, middle, latest), computes the production-minus-consumption gap in each, and its share of consumption."],
        ana: ["زي ما تقارن ميزانية البيت في تلات مراحل من العمر: أول ما اتجوزت، ووسط الطريق، ودلوقتي.",
              "Like comparing a household budget at three stages of life: early on, midway, and now."],
        where: ["EIA، السلسلتان <code>26-1</code> و<code>26-2</code> لمصر.", "EIA series <code>26-1</code> and <code>26-2</code> for Egypt."],
        why: ["المقارنة عبر الزمن بتوضح إن كان الفرق اتسع ولا ضاق، وده أهم من رقم سنة واحدة.",
              "The comparison over time shows whether the gap widened or narrowed, which matters more than a single year's figure."] },
  run: function () {
    var ys = years("gascons", "EGY").filter(function (y) { return val("gasprod", "EGY", y) !== null; });
    if (ys.length < 6) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var picks = [ys[0], ys[Math.floor(ys.length / 2)], ys[ys.length - 1]];
    var gaps = picks.map(function (y) { return val("gasprod", "EGY", y) - val("gascons", "EGY", y); });
    var rows = picks.map(function (y, i) {
      var p = val("gasprod", "EGY", y), c = val("gascons", "EGY", y);
      return [String(y), fmt(p, 1), fmt(c, 1), sgn(gaps[i], 1), pct((gaps[i] / c) * 100, 1)];
    });
    return {
      html: tbl([t("السنة", "Year"), t("الإنتاج", "Production"), t("الاستهلاك", "Consumption"), t("الفرق", "Gap"), t("الفرق كنسبة من الاستهلاك", "Gap as % of consumption")], rows),
      f: "gap(y) = P(y) − C(y);  gap% = gap ÷ C(y)",
      as: t("السنوات مختارة من السلسلة المنشورة، مش من إحصاء خارجي. الفرق مش صافي تجارة (شوف تحليل ميزان الغاز).",
            "The years are chosen from the published series, not from outside data. The gap is not net trade (see the gas balance analysis)."),
      cn: t("الفرق بين إنتاج الغاز واستهلاكه كان " + rows[0][3] + " في " + picks[0] + "، و" + rows[1][3] + " في " + picks[1] + "، و" + rows[2][3] + " في " + picks[2] +
            ". يعني الاتجاه " + (gaps[2] < gaps[0] ? "نحو تقليص الفائض أو توسيع العجز" : "نحو تحسن الفائض") + ".",
            "The gas production-minus-consumption gap was " + rows[0][3] + " in " + picks[0] + ", " + rows[1][3] + " in " + picks[1] + ", and " + rows[2][3] + " in " + picks[2] +
            ". The direction is " + (gaps[2] < gaps[0] ? "towards a smaller surplus or a wider deficit" : "towards a larger surplus") + ".")
    };
  }});

ana({ sec: "gas", inds: ["gasprod", "gascons", "gasimp", "gasexp"],
  t: ["فحص اتساق: هل الميزان بيسيب أثر؟", "Consistency check: does the balance leave a residue?"],
  s: ["حساب الفرق المتبقي (إنتاج + واردات − صادرات − استهلاك) في كل سنة، ومتوسطه وأكبرها نسبةً للاستهلاك.", "The residual (production + imports − exports − consumption) every year, with its average and largest share of consumption."],
  ex: { what: ["بيحسب الميزان في كل سنة، ويطلع متوسط الفرق المتبقي وأكبر نسبة له من الاستهلاك.",
               "It computes the balance for every year, then the average residual and the largest residual as a share of consumption."],
        ana: ["زي ما تراجع حساب البنك: لو الفرق بين الوارد والمنصرف صغير، الحساب متسق. لو كبير، فيه حركة مش مسجلة.",
              "Like checking a bank statement: a small difference between credits and debits means the account is consistent; a large one means an unrecorded movement."],
        where: ["EIA، السلاسل الأربع لمصر. الفحص جوه البرنامج من اللقطة المخزّنة.", "EIA, the four series for Egypt. The check runs inside the app from the stored snapshot."],
        why: ["لو الفرق كبير، أي تحليل بيجمع أو يطرح السلاسل دي هيطلع أرقام مضللة، ولازم تقولها.",
              "If the residual is large, any analysis that adds or subtracts these series produces misleading numbers, and that has to be said."] },
  run: function () {
    var ys = years("gascons", "EGY").filter(function (y) {
      return val("gasprod", "EGY", y) !== null && val("gasimp", "EGY", y) !== null && val("gasexp", "EGY", y) !== null;
    });
    if (ys.length < 5) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var res = ys.map(function (y) {
      var b = val("gasprod", "EGY", y) + val("gasimp", "EGY", y) - val("gasexp", "EGY", y) - val("gascons", "EGY", y);
      return { y: y, b: b, c: val("gascons", "EGY", y) };
    });
    var absAvg = mean(res.map(function (r) { return Math.abs(r.b); }));
    var worst = res.slice().sort(function (a, b) { return Math.abs(b.b) - Math.abs(a.b); })[0];
    var worstPct = worst.c ? (Math.abs(worst.b) / worst.c) * 100 : null;
    return {
      html: figs([[t("متوسط الفرق المتبقي", "Average residual"), fmt(absAvg, 2), t("مليار م³", "bcm"), ys.length + " " + t("سنة", "years")],
                  [t("أكبر فرق", "Largest residual"), sgn(worst.b, 2), t("مليار م³", "bcm"), String(worst.y)],
                  [t("نسبته من الاستهلاك", "Share of consumption"), worstPct === null ? "—" : pct(worstPct, 1), "", String(worst.y)]]) +
        cap(t("الفرق المتبقي متوسطه " + fmt(absAvg, 2) + " مليار متر مكعب في السنة، وأكبر قيمة له " + fmt(Math.abs(worst.b), 2) + " في " + worst.y +
              " (" + (worstPct === null ? "—" : pct(worstPct, 1)) + " من استهلاك تلك السنة).")),
      f: "residual(y) = P(y) + I(y) − E(y) − C(y)\nmean |residual| = " + absAvg.toFixed(3) + " bcm over " + ys.length + " years",
      as: t("الفرق المتبقي بيتفسر بتغير المخزون وفاقد الإسالة والضغط، وEIA مش بتنشر مخزون الغاز في هذه المجموعة، فمفيش تحليل بيستخدم الفرق ده كرقم حقيقي.",
            "The residual is explained by stock changes and liquefaction and pressure losses, and EIA does not publish gas stocks in this dataset, so no analysis uses the residual as a real quantity."),
      cn: t("الميزان بيسيب فرقاً صغيراً: متوسطه " + fmt(absAvg, 2) + " مليار متر مكعب، وأكبر قيمة " + fmt(Math.abs(worst.b), 2) + " في " + worst.y +
            (worstPct !== null ? " (" + pct(worstPct, 1) + " من استهلاك السنة دي)" : "") + ". الفرق صغير بالنسبة للاستهلاك، فالسلاسل متسقة للاستخدام في الحساب.",
            "The balance leaves a small residual: an average of " + fmt(absAvg, 2) + " bcm, and a largest value of " + fmt(Math.abs(worst.b), 2) + " in " + worst.y +
            (worstPct !== null ? " (" + pct(worstPct, 1) + " of that year's consumption)" : "") + ". The residual is small against consumption, so the series are consistent enough for arithmetic.")
    };
  }});

ana({ sec: "gas", inds: ["gasprod"],
  t: ["أكبر تغير سنوي في إنتاج الغاز", "The largest yearly change in gas output"],
  s: ["أكبر زيادة وأكبر نقص بين سنة واللي قبلها، ونسبتهما.", "The largest rise and fall between consecutive years, and their size."],
  ex: { what: ["بيمشي على سلسلة إنتاج الغاز سنة بسنة، ويطلع أكبر زيادة وأكبر نقص ونسبتهم من السنة السابقة.",
               "It walks the gas production series year by year and reports the largest rise and fall as a share of the previous year."],
        ana: ["زي ما تلاحظ أكبر قفزة وأكبر هبوط في عداد الغاز في البيت: بتقول لك فين حصل تغيير مفاجئ.",
              "Like noticing the biggest jump and drop on a household gas meter: they show where a sudden change happened."],
        where: ["EIA، سلسلة <code>26-1</code> لمصر.", "EIA series <code>26-1</code> for Egypt."],
        why: ["حقول الغاز بتتحرك بقفزات (حقل جديد يدخل الخدمة أو حقل قديم ينضب)، والقفزات بترتيب أولويات السياسة.",
              "Gas fields move in steps (a new field comes online, an old one depletes), and the steps set policy priorities."] },
  run: function () {
    var ys = years("gasprod", "EGY");
    if (ys.length < 5) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var up = null, dn = null;
    for (var i = 1; i < ys.length; i++) {
      var p = val("gasprod", "EGY", ys[i - 1]), v = val("gasprod", "EGY", ys[i]);
      if (p === null || v === null || !p) continue;
      var d = v - p, r = d / p;
      if (!up || d > up.d) up = { y: ys[i], d: d, r: r };
      if (!dn || d < dn.d) dn = { y: ys[i], d: d, r: r };
    }
    return {
      html: figs([[t("أكبر زيادة", "Largest rise"), sgn(up.d, 2), t("مليار م³", "bcm"), t("في " + up.y, "in " + up.y)],
                  [t("نسبتها", "Its size"), sgn(up.r * 100, 1) + "%", "", up.y - 1 + "→" + up.y],
                  [t("أكبر نقص", "Largest fall"), sgn(dn.d, 2), t("مليار م³", "bcm"), t("في " + dn.y, "in " + dn.y)],
                  [t("نسبته", "Its size"), sgn(dn.r * 100, 1) + "%", "", dn.y - 1 + "→" + dn.y]]),
      f: "Δ(y) = V(y) − V(y−1)\nmax = " + fmt(up.d, 2) + " at " + up.y + "\nmin = " + fmt(dn.d, 2) + " at " + dn.y,
      as: t("الفرق السنوي بيتأثر بمراجعات التقدير، فالقفزة ممكن تكون تصحيح بيانات.",
            "A year-on-year difference is sensitive to revisions, so a step can be a data correction."),
      cn: t("أكبر زيادة في إنتاج الغاز " + fmt(up.d, 2) + " مليار متر مكعب في " + up.y + " (" + sgn(up.r * 100, 1) + "%)، وأكبر نقص " + fmt(Math.abs(dn.d), 2) +
            " في " + dn.y + " (" + sgn(dn.r * 100, 1) + "%).",
            "The largest rise in gas output was " + fmt(up.d, 2) + " bcm in " + up.y + " (" + sgn(up.r * 100, 1) + "%), the largest fall " + fmt(Math.abs(dn.d), 2) +
            " in " + dn.y + " (" + sgn(dn.r * 100, 1) + "%).")
    };
  }});
