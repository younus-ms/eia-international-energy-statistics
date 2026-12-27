/* ============================================================================
   Section 11 — Series quality and gaps (90–96)
   The analyses here check the data itself: where it is missing, where two
   series are the same by construction, where a series jumps because of a
   revision, and where the accounting does not close. None of them reads a
   change in the numbers as a change in the world.
   ========================================================================== */
sec("quality", "جودة السلاسل والثغرات", "Series quality and gaps");

ana({ sec: "quality", inds: ["oilprod", "oilcons", "gasprod", "gen", "co2", "tecons"],
  t: ["الثغرات في البيانات: فين الأرقام ناقصة", "Gaps in the data: where the numbers are missing"],
  s: ["عدد السنوات الناقصة لكل مؤشر عبر الدول الاثنتي عشرة، وأكثر مؤشر فيه ثغرات، وثغرات مصر وحدها.",
      "The number of missing years per indicator across the twelve countries, the indicator with most gaps, and Egypt's own gaps."],
  ex: { what: ["بيمشي على كل مؤشر وكل دولة، ويعدّ السنوات الناقصة بين أول سنة وآخر سنة، ويجمعهم لكل مؤشر ولكل دولة.",
               "It walks every indicator and every country, counts the missing years between the first and last published year, and adds them up per indicator and per country."],
        ana: ["زي ما تراجع دفتر درجات وتلاقي خانات فاضية: الفاضي مش صفر، هو معلومة مش موجودة، ولازم تتعامل معاها كده.",
              "Like reviewing a grade book with empty cells: an empty cell is not a zero, it is information that is not there, and has to be treated that way."],
        where: ["اللقطة المخزّنة نفسها: كل مؤشر وكل دولة وكل سنة، ومقارنة السنوات المنشورة بالسنوات الممتدة بين أول وآخر سنة.",
               "The stored snapshot itself: every indicator, country and year, comparing published years with the span between the first and last year."],
        why: ["الثغرة بتغيّر معنى أي متوسط أو معدل نمو، ولو مش معلنة بيبقى الرقم الناتج مضلّل من غير ما حد ياخد باله.",
              "A gap changes the meaning of any average or growth rate, and if it is not declared the resulting figure misleads without anyone noticing."] },
  run: function () {
    var byInd = [], byCty = {}, tot = 0;
    CODES.forEach(function (k) {
      var miss = 0;
      CTC.forEach(function (c) { var cv = coverage(k, c); miss += cv.missing.length; });
      byInd.push({ k: k, miss: miss });
      tot += miss;
    });
    CTC.forEach(function (c) { byCty[c] = 0; });
    CODES.forEach(function (k) {
      CTC.forEach(function (c) { byCty[c] += coverage(k, c).missing.length; });
    });
    byInd.sort(function (a, b) { return b.miss - a.miss; });
    var worstCty = null;
    CTC.forEach(function (c) { if (!worstCty || byCty[c] > byCty[worstCty]) worstCty = c; });
    var clean = byInd.filter(function (r) { return r.miss === 0; }).length;
    var egGaps = [];
    CODES.forEach(function (k) {
      var cv = coverage(k, "EGY");
      if (cv.missing.length) egGaps.push([iname(k), nd(k), cv.missing.length, cv.missing.join(", ")]);
    });
    return {
      html: figs([[t("إجمالي الثغرات", "Total gaps"), String(tot), t("سنة·دولة", "country-years"), t("محسوب", "computed")],
                  [t("أكثر مؤشر ثغرات", "Most gaps"), byInd[0].miss + " · " + iname(byInd[0].k), "", nd(byInd[0].k)],
                  [t("مؤشرات بلا ثغرات", "Indicators without gaps"), String(clean), t("من " + byInd.length, "of " + byInd.length), t("محسوب", "computed")],
                  [t("أكثر دولة ثغرات", "Country with most"), byCty[worstCty] + " · " + cname(worstCty), "", t("محسوب", "computed")],
                  [t("ثغرات مصر", "Egypt's gaps"), String(byCty.EGY), "", t("محسوب", "computed")]]) +
        tbl([t("المؤشر", "Indicator"), t("الكود", "Code"), t("سنوات ناقصة", "Missing years")],
          byInd.map(function (r) { return [iname(r.k), nd(r.k), String(r.miss)]; })) +
        (egGaps.length ? tbl([t("مؤشر مصر", "Egypt indicator"), t("الكود", "Code"), t("العدد", "Count"), t("السنوات", "Years")], egGaps) : ""),
      f: "missing(k, c) = years between first and last published year with no value\ntotal = Σ over indicators × countries = " + tot,
      as: t("الثغرة هنا سنة داخل المدى المنشور ومفيش لها قيمة. السنوات قبل أول نشر أو بعد آخر نشر مش ثغرات، ومش محسوبة.",
            "A gap here is a year inside the published span with no value. Years before the first or after the last publication are not gaps and are not counted."),
      cn: t("في البيانات " + tot + " ثغرة سنة·دولة، وأكثر مؤشر فيه ثغرات هو " + iname(byInd[0].k) + " بـ" + byInd[0].miss + " سنة، و" + clean + " مؤشر من " + byInd.length +
            " مفيهوش ثغرات أصلاً. مصر عندها " + byCty.EGY + " ثغرة. أي متوسط أو معدل نمو محسوب على سلسلة فيها ثغرات لازم يقول عدد السنوات اللي اتحسب عليها.",
            "The data contain " + tot + " country-year gaps, the indicator with most is " + iname(byInd[0].k) + " with " + byInd[0].miss + " years, and " + clean + " of " + byInd.length +
            " indicators have none at all. Egypt has " + byCty.EGY + " gaps. Any average or growth rate computed on a series with gaps must state how many years it used.")
    };
  }});

ana({ sec: "quality", inds: ["gasprod", "gascons"],
  t: ["سلاسل بتتساوى بالتصميم: الإنتاج = الاستهلاك بالضبط", "Series equal by construction: production exactly equals consumption"],
  s: ["الدول اللي إنتاج الغاز فيها مطابق لاستهلاكه في كل سنة، وعدد الأزواج المتطابقة، ومعنى ده للتحليل.",
      "The countries where gas production equals gas consumption in every year, how many identical pairs there are, and what that means for analysis."],
  ex: { what: ["بيقارن إنتاج الغاز باستهلاكه لكل دولة وكل سنة، ويعدّ الأزواج المتطابقة تماماً، ويحدد الدول اللي كل سنينها متطابقة.",
               "It compares gas production with gas consumption for every country and year, counts the exactly identical pairs, and identifies the countries where every year matches."],
        ana: ["زي ما تلاقي في كشف حساب بندين دايماً بنفس الرقم: مش لأنهم متساويين في الواقع، لكن لأن واحد منهم محسوب من التاني.",
              "Like finding two lines in a statement that always carry the same number: not because they are equal in reality, but because one is computed from the other."],
        where: ["EIA، سلسلتا <code>26-1</code> و<code>26-2</code> لكل دولة وكل سنة، مليار متر مكعب.",
               "EIA series <code>26-1</code> and <code>26-2</code> for every country and year, billion cubic metres."],
        why: ["لو السلسلتين واحدة، أي تحليل بيقارن الإنتاج بالاستهلاك في الدولة دي بيدوّر على فرق مش موجود بالتصميم، والنتيجة بتطلع صفر مش لأن البلد متوازن.",
              "If the two series are one, any analysis comparing production with consumption in that country looks for a difference that does not exist by design, and the result is zero because of the construction, not because the country is balanced."] },
  run: function () {
    var rows = [], totSame = 0, totPairs = 0;
    CTC.forEach(function (c) {
      var same = 0, diff = 0;
      years("gasprod", c).forEach(function (y) {
        var a = val("gasprod", c, y), b = val("gascons", c, y);
        if (b === null) return;
        totPairs++;
        if (Math.abs(a - b) < 1e-6) { same++; totSame++; } else diff++;
      });
      if (same + diff === 0) return;
      rows.push({ c: c, same: same, diff: diff, all: diff === 0 });
    });
    if (!rows.length) return { html: note(t("لا توجد بيانات.", "No data.")) };
    rows.sort(function (a, b) { return b.same - a.same; });
    var identical = rows.filter(function (r) { return r.all; });
    return {
      html: figs([[t("أزواج متطابقة", "Identical pairs"), String(totSame), t("من " + totPairs, "of " + totPairs), t("محسوب", "computed")],
                  [t("دول كل سنينها متطابقة", "Countries identical every year"), String(identical.length), "", identical.map(function (r) { return cname(r.c); }).join(" · ") || "—"],
                  [t("نسبة التطابق", "Share identical"), pct(totSame / totPairs * 100, 1), "", t("محسوب", "computed")],
                  [t("السعودية", "Saudi Arabia"), (function () { var r = rows.filter(function (x) { return x.c === "SAU"; })[0]; return r ? r.same + " / " + (r.same + r.diff) : "—"; })(), t("سنة", "years"), t("محسوب", "computed")],
                  [t("مصر", "Egypt"), (function () { var r = rows.filter(function (x) { return x.c === "EGY"; })[0]; return r ? r.same + " / " + (r.same + r.diff) : "—"; })(), t("سنة", "years"), t("محسوب", "computed")]]) +
        tbl([t("الدولة", "Country"), t("سنوات متطابقة", "Identical years"), t("سنوات مختلفة", "Differing years"), t("الحالة", "Status")],
          rows.map(function (r) { return [cname(r.c), String(r.same), String(r.diff), r.all ? t("متطابقة تماماً", "identical throughout") : t("مختلفة", "differing")]; })),
      f: "identical(y) = |production(y) − consumption(y)| < 0.000001\nidentical pairs = " + totSame + " of " + totPairs + " = " + pct(totSame / totPairs * 100, 1),
      as: t("التطابق مش خطأ في البيانات بالضرورة: الدولة اللي مفيش عندها تجارة غاز ولا تغير مخزون، الوكالة بتحسب استهلاكها من إنتاجها. لكنه معناه إن السلسلتين مش مصدرين مستقلين.",
            "The equality is not necessarily an error: where a country has no gas trade and no stock change, the agency derives consumption from production. But it does mean the two series are not independent sources."),
      cn: t(totSame + " زوج من " + totPairs + " متطابق تماماً بين إنتاج الغاز واستهلاكه (" + pct(totSame / totPairs * 100, 1) + ")، و" + identical.length + " دولة (" +
            (identical.map(function (r) { return cname(r.c); }).join(" · ") || "—") + ") كل سنينها متطابقة. في الدول دي مينفعش تُقرأ المقارنة بين الإنتاج والاستهلاك كأنها ميزان تجارة، لأن الفرق صفر بالتصميم.",
            totSame + " of " + totPairs + " pairs are exactly identical between gas production and consumption (" + pct(totSame / totPairs * 100, 1) + "), and " + identical.length + " countries (" +
            (identical.map(function (r) { return cname(r.c); }).join(" · ") || "—") + ") match in every year. In those countries the production-consumption comparison cannot be read as a trade balance, because the difference is zero by construction.")
    };
  }});

ana({ sec: "quality", inds: ["resid", "oilcons"],
  t: ["المازوت في مصر: هبوط وصعود مش ممكن يكونا سلوكاً", "Egypt's heavy fuel oil: a fall and a rebound that cannot be behaviour"],
  s: ["سلسلة استهلاك المازوت من 2010، وأكبر هبوط وأكبر صعود، وحجم التغير مقارنةً بالاستهلاك الكلي.",
      "The heavy fuel oil consumption series from 2010, the largest fall and rebound, and the size of the change against total consumption."],
  ex: { what: ["بيتابع استهلاك المازوت سنة بسنة، ويطلع أكبر هبوط وأكبر صعود، ويقارن حجم التغير بالاستهلاك الكلي في نفس السنة.",
               "It follows heavy fuel oil consumption year by year, finds the largest fall and the largest rebound, and compares the size of the change with total consumption in the same year."],
        ana: ["زي ما تلاقي فاتورة بند نزلت للنص في سنتين وطلعت تاني: الأغلب إن التصنيف اتغير، مش إن الاستهلاك اتحرك كده.",
              "Like finding a bill line that halved in two years and came back: most likely the classification changed, not the consumption."],
        where: ["EIA، سلسلة <code>66-2</code> (المازوت) و<code>5-2</code> (الإجمالي) لمصر، ألف برميل يومياً.",
               "EIA series <code>66-2</code> (residual fuel oil) and <code>5-2</code> (total) for Egypt, thousand barrels a day."],
        why: ["لو قرأت الهبوط كأنه تحول في محطات الكهرباء، هتبني استنتاج غلط عن سبب تغير الانبعاثات أو استهلاك الغاز.",
              "Reading the fall as a shift in power stations would build a wrong conclusion about why emissions or gas use changed."] },
  run: function () {
    var ys = years("resid", "EGY").filter(function (y) { return y >= 2000; });
    if (ys.length < 5) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var best = jumpOf("resid", "EGY");
    var low = null, high = null;
    ys.forEach(function (y) {
      var v = val("resid", "EGY", y);
      if (!low || v < low.v) low = { y: y, v: v };
      if (!high || v > high.v) high = { y: y, v: v };
    });
    var last = latest("resid", "EGY");
    var rows = [];
    [2000, 2010, 2014, 2017, 2020, 2022, last.y].forEach(function (y) {
      if (ys.indexOf(y) < 0) return;
      if (rows.some(function (r) { return r[0] === String(y); })) return;
      rows.push([String(y), fmt(val("resid", "EGY", y), 1), pct(val("resid", "EGY", y) / val("oilcons", "EGY", y) * 100, 1)]);
    });
    return {
      html: figs([[t("أعلى قيمة", "Highest"), fmt(high.v, 1), t("ألف ب/ي", "kb/d"), String(high.y)],
                  [t("أقل قيمة", "Lowest"), fmt(low.v, 1), t("ألف ب/ي", "kb/d"), String(low.y)],
                  [t("الهبوط من القمة", "Fall from the peak"), pct((low.v / high.v - 1) * 100, 1), "", high.y + "→" + low.y],
                  [t("القيمة " + last.y, "Value " + last.y), fmt(last.v, 1), t("ألف ب/ي", "kb/d"), "66-2"],
                  [t("أكبر تغير سنوي", "Largest annual change"), sgn(best.d, 1), t("ألف ب/ي", "kb/d"), String(best.y)]]) +
        tbl([t("السنة", "Year"), t("المازوت", "Residual"), t("من الإجمالي", "Of total")], rows),
      f: "share(y) = residual(y) ÷ total consumption(y) × 100\n" + high.y + ": " + fmt(high.v, 1) + " → " + low.y + ": " + fmt(low.v, 1) + " (" + pct((low.v / high.v - 1) * 100, 1) + ")\n" +
        "largest single-year change: " + best.y + " " + sgn(best.d, 1) + " kb/d",
      as: t("الرقم منشور كما هو. التفسير المحتمل هو إعادة تصنيف بين المنتجات أو تحول محطات من المازوت للغاز، والملف مش بيقول السبب — والتحليل مش بيدّعي إنه يعرفه.",
            "The figures are as published. A likely explanation is reclassification between products or stations switching from oil to gas, and the file does not say which; this analysis does not claim to know."),
      cn: t("استهلاك المازوت في مصر نزل من " + fmt(high.v, 1) + " ألف برميل يومياً سنة " + high.y + " إلى " + fmt(low.v, 1) + " سنة " + low.y + " (" + pct((low.v / high.v - 1) * 100, 1) +
            ")، وبعدين رجع لـ" + fmt(last.v, 1) + " سنة " + last.y + ". التغير بالحجم ده في سنين قليلة مش ممكن يكون تغيراً تدريجياً في السلوك، والأرجح إعادة تصنيف أو تحول وقود في محطات. " +
            "أي تحليل بيستخدم المازوت قبل 2020 وبعده لازم ياخد باله من النقطة دي.",
            "Egypt's heavy fuel oil consumption fell from " + fmt(high.v, 1) + " kb/d in " + high.y + " to " + fmt(low.v, 1) + " in " + low.y + " (" + pct((low.v / high.v - 1) * 100, 1) +
            "), then returned to " + fmt(last.v, 1) + " in " + last.y + ". A change of that size in a few years cannot be gradual behaviour; reclassification or a fuel switch at power stations is more likely. " +
            "Any analysis using heavy fuel oil across 2020 has to account for this.")
    };
  }});

ana({ sec: "quality", inds: ["coalres", "coalprod"],
  t: ["احتياطيات الفحم: قفزات محاسبية مش تغير جيولوجي", "Coal reserves: accounting jumps, not geology"],
  s: ["أكبر قفزة سنوية في احتياطي الفحم لكل دولة ونسبتها، والدول اللي احتياطيها اتغير بأكتر من 50% في سنة.",
      "The largest single-year jump in coal reserves per country with its percentage, and the countries whose reserves moved by more than 50% in one year."],
  ex: { what: ["بيتابع احتياطي الفحم سنة بسنة لكل دولة، ويطلع أكبر قفزة سنوية، ويحسب نسبتها، ويحدد الدول اللي عدّت 50% في سنة واحدة.",
               "It follows each country's coal reserves year by year, finds the largest single-year jump, computes its percentage, and identifies countries that moved more than 50% in one year."],
        ana: ["زي ما تلاقي مخزون محل اتغير في يوم واحد: مش لأن البضاعة اتولدت، لكن لأن الجرد اتعمل بطريقة تانية.",
              "Like finding a shop's stock changed in one day: not because goods appeared, but because the inventory was counted differently."],
        where: ["EIA، سلسلة <code>7-6</code> (احتياطي الفحم)، مليون طن قصير، لكل دولة من 2008.",
               "EIA series <code>7-6</code> (coal reserves), million short tons, per country from 2008."],
        why: ["لو حسبت استنزاف الاحتياطي من فرق السنين، هتطلع أرقام ضخمة مش حقيقية، لأن القفزة مراجعة حسابية مش استخراج.",
              "Computing reserve depletion from year-to-year differences would produce huge numbers that are not real, because the jump is a revision rather than extraction."] },
  run: function () {
    var rows = [], big = [];
    CTC.forEach(function (c) {
      var j = jumpOf("coalres", c);
      if (!j) return;
      rows.push({ c: c, y: j.y, from: j.from, to: j.to, d: j.d, pct: j.pct });
      if (j.pct !== null && Math.abs(j.pct) >= 50) big.push({ c: c, y: j.y, pct: j.pct });
    });
    if (!rows.length) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    rows.sort(function (a, b) { return Math.abs(b.pct || 0) - Math.abs(a.pct || 0); });
    var zaf = rows.filter(function (r) { return r.c === "ZAF"; })[0];
    var egy = rows.filter(function (r) { return r.c === "EGY"; })[0];
    return {
      html: figs([[t("أكبر قفزة", "Largest jump"), (rows[0].pct === null ? "—" : pct(Math.abs(rows[0].pct), 0)) + " · " + cname(rows[0].c), "", String(rows[0].y)],
                  [t("دول فوق 50%", "Countries above 50%"), String(big.length), t("من " + rows.length, "of " + rows.length), t("محسوب", "computed")],
                  [t("جنوب أفريقيا", "South Africa"), zaf ? pct(zaf.pct, 0) : "—", "", zaf ? String(zaf.y) : ""],
                  [t("مصر", "Egypt"), egy ? pct(egy.pct, 0) : "—", "", egy ? String(egy.y) : ""],
                  [t("سنوات السلسلة", "Series years"), String(years("coalres", "ZAF").length), t("سنة", "years"), "2008–"]]) +
        tbl([t("الدولة", "Country"), t("السنة", "Year"), t("قبل", "Before"), t("بعد", "After"), t("التغير", "Change")],
          rows.map(function (r) { return [cname(r.c), String(r.y), fmt(r.from, 1), fmt(r.to, 1), sgn(r.d, 1) + " (" + (r.pct === null ? "—" : pct(r.pct, 1)) + ")"]; })),
      f: "jump = reserves(y) − reserves(y−1), largest absolute change per country\n" + (zaf ? cname(zaf.c) + ": " + fmt(zaf.from, 1) + " → " + fmt(zaf.to, 1) + " = " + (zaf.pct === null ? "—" : pct(zaf.pct, 1)) : ""),
      as: t("الاحتياطي رقم منشور بيتحدث بمراجعات الشركات والحكومات، ومش قياس مباشر. القفزة مش استخراج ولا اكتشاف بالضرورة.",
            "Reserves are a published figure updated through company and government revisions, not a direct measurement. A jump is not necessarily extraction or discovery."),
      cn: t(big.length + " دولة من " + rows.length + " اتغير احتياطيها بأكتر من 50% في سنة واحدة، وأكبر قفزة عند " + cname(rows[0].c) + " سنة " + rows[0].y + " (" +
            (rows[0].pct === null ? "—" : pct(rows[0].pct, 1)) + "). ده مش استخراج فحم، ده مراجعة حسابية. أي حساب لسنوات الاحتياطي لازم يستخدم سنة واحدة، مش الفرق بين سنتين.",
            big.length + " of " + rows.length + " countries moved their reserves by more than 50% in a single year, the largest in " + cname(rows[0].c) + " in " + rows[0].y + " (" +
            (rows[0].pct === null ? "—" : pct(rows[0].pct, 1)) + "). That is not coal extraction, it is an accounting revision. Any reserve-years calculation must use one year, not the difference between two.")
    };
  }});

ana({ sec: "quality", inds: ["gengas", "gencoal", "genhydro", "genren"],
  t: ["سلاسل الوقود بتبدأ متأخر: من فين تقدر تقارن", "Fuel series start late: from where comparison is safe"],
  s: ["أول سنة فيها توليد مفصّل لكل وقود وكل دولة، وعدد الدول اللي سلاسلها بتبدأ 1980 مقابل 2000.",
      "The first year with detailed generation for each fuel and country, and how many countries start in 1980 against 2000."],
  ex: { what: ["بيلاقي أول سنة فيها قيمة لتوليد الغاز والفحم والمائية والمتجددة في كل دولة، ويعدّ الدول حسب سنة البداية.",
               "It finds the first year with a value for gas, coal, hydro and renewable generation in each country, and counts the countries by start year."],
        ana: ["زي ما تقارن درجات طلبة بعضهم دخل المدرسة قبل بعض: المقارنة عادلة من السنة اللي كلهم فيها موجودين، مش من أول سنة لأي حد فيهم.",
              "Like comparing pupils who started school in different years: the fair comparison starts in the year they are all present, not in the first year of any of them."],
        where: ["EIA، سلاسل <code>31-12</code> و<code>30-12</code> و<code>33-12</code> و<code>29-12</code> لكل دولة.",
               "EIA series <code>31-12</code>, <code>30-12</code>, <code>33-12</code> and <code>29-12</code> for every country."],
        why: ["لو حسبت نصيب وقود من 1980 لدولة سلسلتها بتبدأ 2000، هتطلع نسبة غلط لأن المقام والمقام مش من نفس الفترة.",
              "Computing a fuel share from 1980 for a country whose series start in 2000 produces a wrong ratio, because the parts and the total do not cover the same period."] },
  run: function () {
    var rows = [], byStart = {};
    CTC.forEach(function (c) {
      var starts = ["gengas", "gencoal", "genhydro", "genren"].map(function (k) { var ys = years(k, c); return ys.length ? ys[0] : null; });
      if (starts.every(function (x) { return x === null; })) return;
      var first = Math.max.apply(null, starts.filter(function (x) { return x !== null; }));
      rows.push({ c: c, starts: starts, first: first });
      byStart[first] = (byStart[first] || 0) + 1;
    });
    if (!rows.length) return { html: note(t("لا توجد بيانات.", "No data.")) };
    rows.sort(function (a, b) { return a.first - b.first; });
    var safe = rows.length ? Math.max.apply(null, rows.map(function (r) { return r.first; })) : null;
    var in1980 = rows.filter(function (r) { return r.first <= 1980; }).length;
    return {
      html: figs([[t("أول سنة آمنة للمقارنة", "First safe comparison year"), String(safe), "", t("لكل الدول", "all countries")],
                  [t("دول من 1980", "Countries from 1980"), String(in1980), t("من " + rows.length, "of " + rows.length), t("محسوب", "computed")],
                  [t("دول من 2000", "Countries from 2000"), String(rows.filter(function (r) { return r.first === 2000; }).length), "", t("محسوب", "computed")],
                  [t("مصر", "Egypt"), (function () { var r = rows.filter(function (x) { return x.c === "EGY"; })[0]; return r ? String(r.first) : "—"; })(), "", "31-12 · 30-12 · 33-12 · 29-12"],
                  [t("إسرائيل", "Israel"), (function () { var r = rows.filter(function (x) { return x.c === "ISR"; })[0]; return r ? String(r.first) : "—"; })(), "", t("حالة خاصة", "special case")]]) +
        tbl([t("الدولة", "Country"), t("غاز", "Gas"), t("فحم", "Coal"), t("مائية", "Hydro"), t("متجددة", "Renewables"), t("البداية الفعلية", "Effective start")],
          rows.map(function (r) { return [cname(r.c)].concat(r.starts.map(function (x) { return x === null ? "—" : String(x); })).concat([String(r.first)]); })),
      f: "start(country) = max over fuels of the first published year\nsafe comparison year = max over countries = " + safe,
      as: t("البداية الفعلية هي أقصى أول سنة بين الأربع سلاسل، لأن النصيب محتاج كل المكونات مع بعض. أي مقارنة قبل كده بتقارن ناقص بكامل.",
            "The effective start is the latest first year among the four series, because a share needs all components together. Any comparison before that compares a partial series with a complete one."),
      cn: t("أول سنة تصلح فيها المقارنة بين كل الدول هي " + safe + "، لأن " + (rows.length - in1980) + " دولة سلاسل الوقود عندها بتبدأ بعد 1980. " +
            "مصر تبدأ " + (function () { var r = rows.filter(function (x) { return x.c === "EGY"; })[0]; return r ? r.first : "—"; })() +
            "، فأي تحليل لنصيب وقود في مصر قبل كده مش ممكن من هذا الملف.",
            "The first year in which all countries can be compared is " + safe + ", because " + (rows.length - in1980) + " countries start their fuel series after 1980. " +
            "Egypt starts in " + (function () { var r = rows.filter(function (x) { return x.c === "EGY"; })[0]; return r ? r.first : "—"; })() +
            ", so any analysis of a fuel share in Egypt before that is not possible from this file.")
    };
  }});

ana({ sec: "quality", inds: ["gen", "tecons", "co2", "oilcons"],
  t: ["آخر سنة مختلفة لكل سلسلة: فخ «آخر رقم»", "Different last years: the trap of the “latest number”"],
  s: ["آخر سنة منشورة لكل مؤشر لمصر، والفرق بينها، وأثر ذلك على أي مقارنة تجمع مؤشرين.",
      "The last published year for each indicator in Egypt, the differences between them, and what that does to any comparison that puts two indicators together."],
  ex: { what: ["بيلاقي آخر سنة فيها قيمة لكل مؤشر لمصر، ويطلّع أكبرها وأصغرها، ويعدّ المؤشرات اللي بتخلص قبل 2025.",
               "It finds the last year with a value for each indicator in Egypt, gives the latest and earliest of those end years, and counts indicators that stop before 2025."],
        ana: ["زي ما تقارن راتب شهر بفاتورة شهر تاني: الأرقام صح، لكن المقارنة غلط لأن الفترتين مختلفتين.",
              "Like comparing one month's salary with another month's bill: the numbers are right, the comparison is wrong because the periods differ."],
        where: ["اللقطة المخزّنة: آخر سنة منشورة لكل مؤشر ولكل دولة.",
               "The stored snapshot: the last published year for every indicator and country."],
        why: ["أي نسبة بتجمع مؤشرين لازم تكون من نفس السنة. لو أخدت آخر رقم من كل واحد، النسبة بتبقى بين سنتين مختلفتين ومحدش بياخد باله.",
              "Any ratio that combines two indicators has to use the same year. Taking each one's latest value produces a ratio across two different years that nobody notices."] },
  run: function () {
    var rows = [];
    CODES.forEach(function (k) {
      var L = latest(k, "EGY");
      if (L) rows.push({ k: k, y: L.y });
    });
    if (!rows.length) return { html: note(t("لا توجد بيانات.", "No data.")) };
    rows.sort(function (a, b) { return a.y - b.y; });
    var maxY = rows[rows.length - 1].y, minY = rows[0].y;
    var early = rows.filter(function (r) { return r.y < maxY; });
    var byYear = {};
    rows.forEach(function (r) { byYear[r.y] = (byYear[r.y] || 0) + 1; });
    return {
      html: figs([[t("أحدث سنة", "Most recent year"), String(maxY), "", t("محسوب", "computed")],
                  [t("أقدم نهاية", "Earliest end"), String(minY) + " · " + iname(rows[0].k), "", nd(rows[0].k)],
                  [t("مؤشرات قبل " + maxY, "Indicators before " + maxY), String(early.length), t("من " + rows.length, "of " + rows.length), t("محسوب", "computed")],
                  [t("عدد سنوات النهاية", "Distinct end years"), String(Object.keys(byYear).length), "", t("محسوب", "computed")],
                  [t("مؤشرات تنتهي " + maxY, "Indicators ending " + maxY), String(byYear[maxY] || 0), "", t("محسوب", "computed")]]) +
        tbl([t("سنة النهاية", "End year"), t("عدد المؤشرات", "Indicators"), t("المؤشرات", "Which")],
          Object.keys(byYear).sort().map(function (y) {
            return [y, String(byYear[y]), rows.filter(function (r) { return String(r.y) === y; }).map(function (r) { return iname(r.k); }).join(" · ")];
          })),
      f: "end(k) = last published year for indicator k in Egypt\nend years in this file: " + Object.keys(byYear).sort().join(", "),
      as: t("الاختيار هنا لمصر فقط؛ الدول التانية ممكن تختلف. المؤشرات اللي تنتهي قبل غيرها مش أقل صحة، لكنها مش قابلة للجمع مع مؤشر ينتهي بعدها في نفس السنة.",
            "This is Egypt only; other countries can differ. An indicator that ends earlier is not less valid, but it cannot be combined with a later-ending indicator in the same year."),
      cn: t("آخر سنة منشورة بتختلف بين المؤشرات: من " + minY + " إلى " + maxY + "، و" + early.length + " مؤشر من " + rows.length + " ب ينتهي قبل " + maxY + ". " +
            "أي نسبة بتجمع مؤشرين (مثل الانبعاثات لكل وحدة طاقة) لازم تتحسب في سنة موجودة في الاتنين، وإلا بتبقى نسبة بين سنتين.",
            "The last published year differs across indicators, from " + minY + " to " + maxY + ", and " + early.length + " of " + rows.length + " indicators end before " + maxY + ". " +
            "Any ratio combining two indicators (such as emissions per unit of energy) must be computed in a year where both exist, otherwise it is a ratio across two years.")
    };
  }});

ana({ sec: "quality", inds: ["gasimp", "gascons", "oilprod", "crude", "ngpl"],
  t: ["تناقضات حسابية صغيرة: الاستيراد أكبر من الاستهلاك", "Small accounting contradictions: imports above consumption"],
  s: ["عدد الحالات اللي الاستيراد فيها أكبر من الاستهلاك لكل دولة، وحالة مصر في 1990 بين إجمالي السوائل والخام.",
      "How many times imports exceed consumption in each country, and Egypt's 1990 case where total liquids differ from crude plus plant liquids."],
  ex: { what: ["بيدور على كل سنة فيها استيراد غاز أكبر من الاستهلاك، ويعدّها لكل دولة، وبيقارن إجمالي إنتاج السوائل بمجموع الخام وسوائل الغاز في مصر سنة 1990.",
               "It finds every year where gas imports exceed consumption, counts them per country, and compares Egypt's total liquids production with crude plus plant liquids in 1990."],
        ana: ["زي ما تلاقي في كشف حساب مصروف أكبر من الرصيد المتاح: ممكن يكون فيه تحويل داخلي مش مسجّل، بس لازم تعرف إنه موجود.",
              "Like finding a statement where an outflow exceeds the available balance: there may be an unrecorded internal transfer, but you need to know it is there."],
        where: ["EIA، سلاسل <code>26-3</code> و<code>26-2</code> لكل دولة، و<code>53-1</code> و<code>57-1</code> و<code>58-1</code> لمصر.",
               "EIA series <code>26-3</code> and <code>26-2</code> for every country, and <code>53-1</code>, <code>57-1</code>, <code>58-1</code> for Egypt."],
        why: ["التناقض مش بالضرورة خطأ، لكنه بيحدد أي نسبة استيراد تطلع فوق 100%، ولازم تتعامل معاها كحالة خاصة مش كاعتماد كامل.",
              "The contradiction is not necessarily an error, but it determines which import ratios exceed 100%, and those have to be handled as special cases rather than full dependence."] },
  run: function () {
    var rows = [], tot = 0;
    CTC.forEach(function (c) {
      var n = 0, ys = years("gascons", c);
      ys.forEach(function (y) {
        var i = val("gasimp", c, y), k = val("gascons", c, y);
        if (i !== null && k !== null && i > k + 1e-9) n++;
      });
      if (n) { rows.push({ c: c, n: n, span: ys.length }); tot += n; }
    });
    var egGap = null;
    if (val("oilprod", "EGY", 1990) !== null && val("crude", "EGY", 1990) !== null && val("ngpl", "EGY", 1990) !== null) {
      egGap = val("oilprod", "EGY", 1990) - (val("crude", "EGY", 1990) + val("ngpl", "EGY", 1990));
    }
    rows.sort(function (a, b) { return b.n - a.n; });
    return {
      html: figs([[t("حالات الاستيراد > الاستهلاك", "Imports above consumption"), String(tot), t("سنة·دولة", "country-years"), t("محسوب", "computed")],
                  [t("دول فيها الحالة", "Countries affected"), String(rows.length), t("من " + CTC.length, "of " + CTC.length), t("محسوب", "computed")],
                  [t("أكثر دولة", "Most affected"), rows.length ? rows[0].n + " · " + cname(rows[0].c) : "—", "", t("محسوب", "computed")],
                  [t("مصر 1990: إجمالي − (خام + سوائل غاز)", "Egypt 1990: total − (crude + NGL)"), egGap === null ? "—" : sgn(egGap, 1), t("ألف ب/ي", "kb/d"), "53-1 − 57-1 − 58-1"],
                  [t("مصر 2025", "Egypt 2025"), (function () {
                    var a = val("oilprod", "EGY", 2025), b = val("crude", "EGY", 2025), d = val("ngpl", "EGY", 2025);
                    return (a === null || b === null || d === null) ? "—" : sgn(a - (b + d), 1);
                  })(), t("ألف ب/ي", "kb/d"), "53-1 − 57-1 − 58-1"]]) +
        (rows.length ? tbl([t("الدولة", "Country"), t("عدد السنوات", "Years"), t("من إجمالي", "Of total")],
          rows.map(function (r) { return [cname(r.c), String(r.n), String(r.span)]; })) : ""),
      f: "flag(y) = imports(y) > consumption(y)\ncount over all countries and years = " + tot +
        (egGap === null ? "" : "\nEgypt 1990: " + fmt(val("oilprod", "EGY", 1990), 1) + " − (" + fmt(val("crude", "EGY", 1990), 1) + " + " + fmt(val("ngpl", "EGY", 1990), 1) + ") = " + fmt(egGap, 1)),
      as: t("الحالات دي ممكن تكون إعادة تصدير أو تغير مخزون أو فرق توقيت في التسجيل. مش بالضرورة خطأ، لكنها بتكسر أي حساب بيفترض إن الاستيراد جزء من الاستهلاك.",
            "These cases can be re-export, stock change or a timing difference in recording. They are not necessarily errors, but they break any calculation that assumes imports are a part of consumption."),
      cn: t("في " + tot + " حالة سنة·دولة الاستيراد أكبر من الاستهلاك، موزّعة على " + rows.length + " دولة. في مصر، إجمالي إنتاج السوائل سنة 1990 كان أقل من الخام زائد سوائل الغاز بـ" +
            (egGap === null ? "—" : fmt(Math.abs(egGap), 1)) + " ألف برميل يومياً، والفرق اتقفل بعد كده. الحالات دي بتفسّر أي نسبة استيراد فوق 100%، ومينفعش تُقرأ كاعتماد كامل.",
            "In " + tot + " country-year cases imports exceed consumption, spread over " + rows.length + " countries. In Egypt, 1990 total liquids production was " +
            (egGap === null ? "—" : fmt(Math.abs(egGap), 1)) + " kb/d below crude plus plant liquids, and the difference closed afterwards. These cases explain any import ratio above 100%, and must not be read as full dependence.")
    };
  }});
