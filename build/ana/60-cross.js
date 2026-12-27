/* ============================================================================
   Section 6 — Across countries and forward
   ========================================================================== */
sec("cross", "عبر الدول وإلى الأمام", "Across countries and forward");

ana({ sec: "cross", inds: ["tecons", "oilprod", "gasprod", "gen", "co2"],
  t: ["مصر بالنسبة لحجمها: فين أقوى وفين أضعف؟", "Egypt relative to its size: where stronger, where weaker?"],
  s: ["ترتيب مصر في كل مؤشر مقارنةً بترتيبها في إجمالي استهلاك الطاقة، اللي بيمثل حجمها.", "Egypt's rank in every indicator against its rank in total energy consumption, which stands for its size."],
  ex: { what: ["بيطلع ترتيب مصر في إجمالي استهلاك الطاقة (مقياس الحجم)، وبعدين ترتيبها في كل مؤشر، والفرق بين الترتيبين.",
               "It takes Egypt's rank in total energy consumption as a size benchmark, then its rank in every indicator, and the difference between the two."],
        ana: ["زي ما تقارن درجة طالب في مادة بترتيبه العام في الفصل: لو أعلى من ترتيبه العام، يبقى المادة دي نقطة قوة.",
              "Like comparing a pupil's mark in one subject with their overall class rank: a better subject rank means that subject is a strength."],
        where: ["EIA، كل المؤشرات الظاهرة، وكل دولة بآخر سنة عندها. مقياس الحجم هو ترتيب إجمالي استهلاك الطاقة (<code>44-2</code>).",
               "EIA, all visible indicators, each country at its latest year. The size benchmark is the rank in total energy consumption (<code>44-2</code>)."],
        why: ["بيوضح فين مصر أكبر أو أصغر من حجمها العام، وده أنفع من ترتيب خام بيقول إن أكبر بلد أول في كل حاجة.",
              "It shows where Egypt is bigger or smaller than its overall size, which is more useful than a raw ranking where the largest country is first in everything."] },
  run: function () {
    var size = rankOf("tecons", "EGY");
    if (!size) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var rows = [], better = 0, worse = 0, same = 0;
    CODES.forEach(function (code) {
      var r = rankOf(code, "EGY");
      if (!r) return;
      var n = rankAt(code).length;
      var rel = size.rank - r.rank;   /* positive: better rank than size */
      if (rel > 0) better++; else if (rel < 0) worse++; else same++;
      rows.push([esc(iname(code)), String(r.rank) + " / " + n,
                 rel > 0 ? t("أقوى من حجمها", "stronger than size") : (rel < 0 ? t("أضعف من حجمها", "weaker than size") : t("زي حجمها", "at its size")),
                 String(r.y)]);
    });
    return {
      html: figs([[t("ترتيب الحجم (إجمالي الطاقة)", "Size rank (total energy)"), size.rank + " / " + rankAt("tecons").length, "", "44-2 · " + size.y],
                  [t("أقوى من حجمها", "Stronger than size"), String(better), t("مؤشراً", "indicators"), ""],
                  [t("أضعف من حجمها", "Weaker than size"), String(worse), t("مؤشراً", "indicators"), ""],
                  [t("زي حجمها", "At its size"), String(same), t("مؤشراً", "indicators"), ""]]) +
        tbl([t("المؤشر", "Indicator"), t("المرتبة", "Rank"), t("بالنسبة لحجمها", "Relative to size"), t("السنة", "Year")], rows),
      f: "size rank = rank in total energy consumption = " + size.rank + " of " + rankAt("tecons").length +
        "\nrelative = size_rank − indicator_rank  (positive means a better rank than its size)",
      as: t("المقارنة بترتيب الحجم بتفترض إن الحجم بيفسر الترتيب في كل حاجة تقريباً. المؤشرات بوحدات مختلفة، فالمقارنة في الترتيب فقط، مش في القيمة.",
            "Comparing with the size rank assumes size largely explains every ranking. Indicators are in different units, so the comparison is of ranks only, not of values."),
      cn: t("مصر " + size.rank + " في إجمالي استهلاك الطاقة من " + rankAt("tecons").length + "، وترتيبها أحسن من ترتيب حجمها في " + better +
            " مؤشراً وأسوأ في " + worse + ". المؤشرات اللي ترتيبها أحسن من حجمها هي اللي مصر فيها أكبر من المتوقع من حجمها، زي الغاز والكهرباء.",
            "Egypt ranks " + size.rank + " of " + rankAt("tecons").length + " in total energy consumption, ranks better than its size in " + better +
            " indicators and worse in " + worse + ". Indicators where it ranks better than its size are where Egypt is larger than its size would suggest, such as gas and electricity.")
    };
  }});

ana({ sec: "cross", inds: ["oilcons", "gascons", "gen", "co2", "genren"],
  t: ["مصر مقابل وسيط الجيران", "Egypt against the neighbours' median"],
  s: ["نسبة رقم مصر إلى وسيط الدول الاثنتي عشرة في خمسة مؤشرات.", "Egypt's value relative to the median of the twelve countries in five indicators."],
  ex: { what: ["بيحسب وسيط الدول الاثنتي عشرة (الرقم اللي في النص) لكل مؤشر، ويقسم رقم مصر عليه.",
               "It computes the median of the twelve countries for each indicator and divides Egypt's value by it."],
        ana: ["زي ما تقارن طول ابنك بمتوسط طول فصله: مش الأول ولا الأخير، لكن مكانه واضح.",
              "Like comparing a child's height with the class average: not first or last, but the position is clear."],
        where: ["EIA، آخر سنة لكل دولة، وكل مؤشر بوحدته.", "EIA, each country's latest year, each indicator in its own unit."],
        why: ["المتوسط بيتأثر بالدول الكبيرة جداً، والوسيط بيقول مكان مصر الحقيقي بين جيرانها.",
              "The mean is pulled by very large countries; the median shows Egypt's real position among its neighbours."] },
  run: function () {
    var codes = ["oilcons", "gascons", "gen", "co2", "genren"];
    var rows = [], ratios = [];
    codes.forEach(function (code) {
      var rows2 = rankAt(code, 9999);
      var med = median(rows2.map(function (r) { return r.v; }));
      var eg = rows2.filter(function (r) { return r.cty === "EGY"; })[0];
      if (!eg || med === null) return;
      ratios.push(eg.v / med);
      rows.push([esc(iname(code)), fmt(eg.v, IND[code].dec), fmt(med, IND[code].dec),
                 "×" + fmt(eg.v / med, 2), String(eg.y)]);
    });
    var nAbove = ratios.filter(function (x) { return x > 1; }).length;
    var maxIdx = ratios.indexOf(Math.max.apply(null, ratios)), minIdx = ratios.indexOf(Math.min.apply(null, ratios));
    var maxRatio = ratios[maxIdx], minRatio = ratios[minIdx];
    return {
      html: tbl([t("المؤشر", "Indicator"), t("مصر", "Egypt"), t("وسيط الاثنتي عشرة", "Median of the twelve"), t("النسبة", "Ratio"), t("السنة", "Year")], rows),
      f: "ratio = V(EGY) ÷ median(V over the twelve), each indicator at its own latest year",
      as: t("الوسيط بيفترض إن الدول قابلة للمقارنة، وهي مش متساوية في الحجم. النسبة بتقيس الحجم النسبي، ومش بتقيس الكفاءة.",
            "The median assumes the countries are comparable, and they are not equal in size. The ratio measures relative size, not efficiency."),
      cn: t("مصر أعلى من وسيط الجيران في " + nAbove + " من " + rows.length + " مؤشرات" +
            (nAbove < rows.length ? "، وأقل في " + (rows.length - nAbove) : "") + ". أعلى نسبة هي في " + iname(codes[maxIdx]) +
            " بـ×" + fmt(maxRatio, 2) + " الوسيط، وأقل نسبة في " + iname(codes[minIdx]) + " بـ×" + fmt(minRatio, 2) + ".",
            "Egypt is above the neighbours' median in " + nAbove + " of " + rows.length + " indicators" +
            (nAbove < rows.length ? ", below it in " + (rows.length - nAbove) : "") + ". The highest ratio is " + iname(codes[maxIdx]) +
            " at ×" + fmt(maxRatio, 2) + " the median, the lowest is " + iname(codes[minIdx]) + " at ×" + fmt(minRatio, 2) + ".")
    };
  }});

ana({ sec: "cross", inds: ["genren", "gen"],
  t: ["مين حسّن حصة المتجددة؟", "Who improved the renewable share?"],
  s: ["تغير حصة المتجددة من التوليد بين 2000 وآخر سنة، لكل دولة.", "The change in the renewable share of generation between 2000 and the latest year, for every country."],
  ex: { what: ["لكل دولة، بيطلع حصة المتجددة في 2000 وفي آخر سنة، والفرق بالنقاط المئوية، ويرتب.",
               "For each country it computes the renewable share in 2000 and the latest year, the difference in percentage points, and ranks them."],
        ana: ["زي ما تقارن تقدم تلاميذ من نقطة بداية واحدة: المهم مين زاد كام، مش مين أعلى رقم.",
              "Like comparing pupils' progress from one starting point: what matters is who gained how much, not who has the highest mark."],
        where: ["EIA، السلسلتان <code>29-12</code> و<code>2-12</code> لكل دولة.", "EIA series <code>29-12</code> and <code>2-12</code> for each country."],
        why: ["التغير في الحصة بيقول مين اتحرك فعلاً في التحول، ومين فضل في مكانه رغم الكلام.",
              "The change in share shows who actually moved in the transition and who stayed put despite the talk."] },
  run: function () {
    var rows = [];
    CTC.forEach(function (c) {
      var L = latest("gen", c);
      if (!L) return;
      var a = ratio("genren", "gen", c, 2000), b = ratio("genren", "gen", c, L.y);
      if (a === null || b === null) return;
      rows.push({ c: c, a: a, b: b, d: (b - a) * 100, y: L.y });
    });
    if (rows.length < 3) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    rows.sort(function (a, b) { return b.d - a.d; });
    var eg = rows.filter(function (r) { return r.c === "EGY"; })[0];
    return {
      html: figs([[t("مصر 2000", "Egypt 2000"), eg ? pct(eg.a * 100, 1) : "—", "", "2000"],
                  [t("مصر " + (eg ? eg.y : ""), "Egypt " + (eg ? eg.y : "")), eg ? pct(eg.b * 100, 1) : "—", "", eg ? String(eg.y) : ""],
                  [t("تغير مصر", "Egypt's change"), eg ? sgn(eg.d, 1) + " " + t("نقطة", "pt") : "—", "", "2000→" + (eg ? eg.y : "")]]) +
        tbl([t("الدولة", "Country"), t("2000", "2000"), t("آخر سنة", "Latest"), t("التغير", "Change")],
          rows.map(function (r) { return [esc(cname(r.c)), pct(r.a * 100, 1), pct(r.b * 100, 1), sgn(r.d, 1) + " " + t("نقطة", "pt")]; })),
      f: "change = share(latest) − share(2000), in percentage points",
      as: t("الحصة بتتأثر بحجم التوليد الكلي كمان، فدولة ممكن تزيد توليد المتجددة وحصتها تنزل لو الإجمالي كبر أسرع.",
            "The share is also affected by total generation, so a country can add renewable output while its share falls if the total grew faster."),
      cn: t("حصة المتجددة في مصر تغيرت " + (eg ? sgn(eg.d, 1) + " نقطة" : "—") + " بين 2000 و" + (eg ? eg.y : "") +
            ". أعلى تحسن " + cname(rows[0].c) + " بـ" + sgn(rows[0].d, 1) + " نقطة، وأكبر تراجع " + cname(rows[rows.length - 1].c) + " بـ" + sgn(rows[rows.length - 1].d, 1) + ".",
            "Egypt's renewable share changed by " + (eg ? sgn(eg.d, 1) + " points" : "—") + " between 2000 and " + (eg ? eg.y : "") +
            ". The largest gain is " + cname(rows[0].c) + " with " + sgn(rows[0].d, 1) + " points, the largest fall " + cname(rows[rows.length - 1].c) + " with " + sgn(rows[rows.length - 1].d, 1) + ".")
    };
  }});

ana({ sec: "cross", inds: ["gen"],
  t: ["سنين اللحاق: مصر وتركيا", "Years to catch up: Egypt and Türkiye"],
  s: ["كم سنة تحتاج مصر لتوصل لتوليد تركيا الحالي لو كملت بمعدل نموها الأخير.", "How many years Egypt needs to reach Türkiye's current generation if it keeps its recent growth rate."],
  ex: { what: ["بياخد الفرق بين توليد تركيا وتوليد مصر، ويقسمه على معدل نمو مصر السنوي المركّب في آخر عشر سنين، ويطلع عدد السنوات.",
               "It takes the gap between Türkiye's generation and Egypt's, applies Egypt's compound growth of the last ten years, and gives the number of years."],
        ana: ["زي ما تحسب إمتى هتوصل لمحطة بعيدة لو مشيت بنفس السرعة الحالية: الرقم مفيد، لكنه بيفترض إن الطريق مش هيتغير.",
              "Like working out when you will reach a distant station at your current speed: useful, but it assumes the road does not change."],
        where: ["EIA، سلسلة <code>2-12</code> للبلدين.", "EIA series <code>2-12</code> for both countries."],
        why: ["بيحول الفجوة من رقم إلى وقت، وده أسهل في الفهم وأصعب في الادعاء — لأن أي تغيير في المعدل بيغير النتيجة كلها.",
              "It turns a gap into time, which is easier to grasp and harder to overclaim, because any change in the rate changes the whole answer."] },
  run: function () {
    var L = latest("gen", "EGY"), T = latest("gen", "TUR");
    if (!L || !T) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var g = grow("gen", "EGY", L.y - 10, L.y);
    if (g === null || g <= 0) return { html: note(t("معدل النمو غير كافٍ لحساب اللحاق.", "The growth rate is not enough to compute catch-up.")) };
    var years = Math.log(T.v / L.v) / Math.log(1 + g);
    return {
      html: figs([[t("توليد مصر " + L.y, "Egypt " + L.y), fmt(L.v, 1), t("ت.ك.و.س", "TWh"), "2-12"],
                  [t("توليد تركيا " + T.y, "Türkiye " + T.y), fmt(T.v, 1), t("ت.ك.و.س", "TWh"), "2-12"],
                  [t("معدل مصر (10 سنوات)", "Egypt's rate (10y)"), sgn(g * 100, 2) + "%", t("في السنة", "per year"), "2-12"],
                  [t("سنين اللحاق", "Years to catch up"), fmt(years, 1), t("سنة", "years"), t("محسوب", "computed")]]),
      f: "years = ln( G(TUR) ÷ G(EGY) ) ÷ ln(1 + g)\n     = ln(" + fmt(T.v, 1) + " ÷ " + fmt(L.v, 1) + ") ÷ ln(1 + " + g.toFixed(4) + ") = " + years.toFixed(1),
      as: t("الحساب بيفترض إن معدل مصر يفضل ثابت وإن تركيا تقف مكانها. أي نمو لتركيا بيطوّل المدة، ومفيش هنا أي تنبؤ — ده حساب.",
            "The computation assumes Egypt's rate stays constant and Türkiye stands still. Any growth in Türkiye lengthens the period; this is arithmetic, not a forecast."),
      cn: t("لو مصر كملت بمعدل " + sgn(g * 100, 2) + "% في السنة وتركيا وقفت، مصر تحتاج " + fmt(years, 1) + " سنة لتوصل لتوليد تركيا الحالي (" + fmt(T.v, 1) + " ت.ك.و.س).",
            "If Egypt keeps " + sgn(g * 100, 2) + "% a year and Türkiye stands still, Egypt needs " + fmt(years, 1) + " years to reach Türkiye's current generation (" + fmt(T.v, 1) + " TWh).")
    };
  }});

ana({ sec: "cross", inds: ["oilcons"],
  t: ["إسقاط استهلاك النفط إلى 2040", "Projecting oil consumption to 2040"],
  s: ["آخر رقم مقاس، ومعدل آخر عشر سنين، والنتيجة في 2040 بمعادلة ظاهرة.", "The latest measured value, the last ten years' rate, and the 2040 result with the formula shown."],
  ex: { what: ["بياخد آخر رقم لاستهلاك النفط، ويطبّق عليه معدل نمو آخر عشر سنوات، ويطلع الرقم في 2040 بالمعادلة.",
               "It takes the latest oil consumption value, applies the growth of the last ten years, and produces the 2040 value with the formula."],
        ana: ["زي ما تحسب إيجار البيت بعد خمسة عشر سنة لو زاد بنفس النسبة كل سنة: الرقم للتحضير، مش للتأكيد.",
              "Like working out rent in fifteen years if it rises by the same percentage each year: a figure for preparation, not for certainty."],
        where: ["EIA، سلسلة <code>5-2</code> لمصر، والمعدل محسوب من 2015 لآخر سنة.", "EIA series <code>5-2</code> for Egypt, with the rate computed from 2015 to the latest year."],
        why: ["بيقول حجم الضغط المتوقع على الاستيراد والتكرير والشبكة، وهو أساس أي تخطيط طاقة.",
              "It shows the expected pressure on imports, refining and the grid, which is the basis of any energy plan."] },
  run: function () {
    var L = latest("oilcons", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var g = grow("oilcons", "EGY", L.y - 10, L.y);
    if (g === null) return { html: note(t("المعدل غير متاح.", "The rate is not available.")) };
    var h = 2040, v = L.v * Math.pow(1 + g, h - L.y);
    return {
      html: figs([[t("الأساس " + L.y, "Base " + L.y), fmt(L.v, 1), t("ألف ب/ي", "kb/d"), "5-2 · " + L.y],
                  [t("المعدل", "Rate"), sgn(g * 100, 2) + "%", t("في السنة", "per year"), (L.y - 10) + "→" + L.y],
                  [t("إسقاط " + h, "Projection " + h), fmt(v, 1), t("ألف ب/ي", "kb/d"), t("إسقاط", "projection")],
                  [t("الفرق عن الأساس", "Change from base"), sgn(v - L.v, 1), t("ألف ب/ي", "kb/d"), pct(((v - L.v) / L.v) * 100, 1)]]) +
        note(t("ده إسقاط حسابي من البرنامج، مش رقم من EIA. بيفترض إن المعدل ثابت 15 سنة وإن مفيش تحول كبير في النقل أو الدعم أو الأسعار.",
               "This is the app's arithmetic, not an EIA figure. It assumes the rate stays constant for fifteen years and that transport, subsidies and prices do not shift materially."), "proj"),
      f: "V(" + h + ") = V(" + L.y + ") × (1 + g)^(" + h + " − " + L.y + ")\n      = " + fmt(L.v, 1) + " × (1 + " + g.toFixed(5) + ")^" + (h - L.y) + " = " + fmt(v, 1),
      as: t("نفس معادلة صفحة المحاكاة، والمعدل من البيانات المنشورة. النتيجة مش وعد ومش تنبؤ إحصائي.",
            "The same formula as the simulation screen, with the rate taken from published data. The result is not a promise and not a statistical forecast."),
      cn: t("لو استهلاك النفط في مصر كمل بمعدل " + sgn(g * 100, 2) + "% في السنة، هيوصل " + fmt(v, 1) + " ألف برميل يومياً في " + h +
            "، أي " + pct(((v - L.v) / L.v) * 100, 1) + " فوق مستوى " + L.y + ".",
            "If Egypt's oil consumption keeps " + sgn(g * 100, 2) + "% a year, it reaches " + fmt(v, 1) + " thousand barrels per day in " + h +
            ", " + pct(((v - L.v) / L.v) * 100, 1) + " above the " + L.y + " level.")
    };
  }});

ana({ sec: "cross", inds: ["gasprod", "gascons"],
  t: ["الغاز: الفجوة بين الإنتاج والاستهلاك إلى 2040", "Gas: the production-consumption gap to 2040"],
  s: ["أول سنة في التاريخ سبق فيها الاستهلاك الإنتاج، والفجوة في سنة الأساس، والفجوة المتوقعة في 2040 بمعدل كل سلسلة.", "The first historical year consumption passed production, the gap in the base year, and the projected 2040 gap at each series' own rate."],
  ex: { what: ["بيلاقي أول سنة في السلسلة المنشورة سبق فيها الاستهلاك الإنتاج، ويحسب الفجوة في سنة الأساس، ويطبق معدل كل سلسلة عشان يطلع الفجوة في 2040.",
               "It finds the first year in the published series where consumption passed production, computes the base-year gap, and applies each series' growth to get the 2040 gap."],
        ana: ["زي ما تتابع دخل ومصروف بيت: أول شهر سبق فيه المصروف الدخل هو لحظة التحول، وبعدها السؤال بيبقى إزاي الفجوة بتكبر.",
              "Like following a household's income and spending: the first month spending passed income is the turning point, and after that the question is how fast the gap widens."],
        where: ["EIA، السلسلتان <code>26-1</code> و<code>26-2</code> لمصر. المعدلات محسوبة من 2015 لآخر سنة.", "EIA series <code>26-1</code> and <code>26-2</code> for Egypt. Rates are computed from 2015 to the latest year."],
        why: ["الفجوة هي حجم الغاز اللي لازم يتغطى باستيراد أو بتقليل الاستهلاك، وحجمها في 2040 بيحدد حجم الاستثمار المطلوب.",
              "The gap is the gas that must be covered by imports or by lower demand, and its 2040 size sets the investment needed."] },
  run: function () {
    var Lp = latest("gasprod", "EGY"), Lc = latest("gascons", "EGY");
    if (!Lp || !Lc) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y = Math.min(Lp.y, Lc.y);
    var p0 = val("gasprod", "EGY", y), c0 = val("gascons", "EGY", y);
    var gp = grow("gasprod", "EGY", y - 10, y), gc = grow("gascons", "EGY", y - 10, y);
    if (gp === null || gc === null) return { html: note(t("المعدلات غير متاحة.", "The rates are not available.")) };
    var hist = null;
    years("gascons", "EGY").forEach(function (yy) {
      var p = val("gasprod", "EGY", yy), c = val("gascons", "EGY", yy);
      if (hist === null && p !== null && c !== null && c > p) hist = yy;
    });
    var h = 2040;
    var pH = p0 * Math.pow(1 + gp, h - y), cH = c0 * Math.pow(1 + gc, h - y);
    return {
      html: figs([[t("أول سنة سبق فيها الاستهلاك", "First year consumption passed"), hist === null ? t("لا يوجد", "none") : String(hist), "", t("من السلسلة", "from the series")],
                  [t("الفجوة " + y, "Gap " + y), sgn(p0 - c0, 1), t("مليار م³", "bcm"), "26-1 − 26-2"],
                  [t("معدل الإنتاج", "Production rate"), sgn(gp * 100, 2) + "%", t("في السنة", "per year"), (y - 10) + "→" + y],
                  [t("معدل الاستهلاك", "Consumption rate"), sgn(gc * 100, 2) + "%", t("في السنة", "per year"), (y - 10) + "→" + y],
                  [t("الفجوة " + h, "Gap " + h), sgn(pH - cH, 1), t("مليار م³", "bcm"), t("إسقاط", "projection")]]) +
        note(t("الفجوة في 2040 إسقاط حسابي من البرنامج، مش رقم EIA: معدلان ثابتان 15 سنة، ومفيش اكتشافات جديدة ولا تحول كبير في توليد الكهرباء. الفجوة في سنة الأساس رقم منشور.",
               "The 2040 gap is the app's arithmetic, not an EIA figure: two constant rates for 15 years, with no new discoveries and no major shift in power generation. The base-year gap is published data."), "proj"),
      f: "gap(y) = P(y) − C(y)\n" + y + ": " + fmt(p0, 1) + " − " + fmt(c0, 1) + " = " + fmt(p0 - c0, 1) +
        "\nP(" + h + ") = " + fmt(p0, 1) + " × (1" + (gp >= 0 ? "+" : "−") + Math.abs(gp).toFixed(5) + ")^" + (h - y) + " = " + fmt(pH, 1) +
        "\nC(" + h + ") = " + fmt(c0, 1) + " × (1+" + gc.toFixed(5) + ")^" + (h - y) + " = " + fmt(cH, 1) +
        "\ngap(" + h + ") = " + fmt(pH - cH, 1),
      as: t("معدلان ثابتان 15 سنة، ومفيش تغير في تعريف السلاسل. أي اكتشاف جديد أو تحول في الكهرباء بيغير النتيجة.",
            "Two constant rates for 15 years, with no change in series definitions. Any new discovery or shift in power generation changes the result."),
      cn: t("الاستهلاك سبق الإنتاج أول مرة في " + (hist === null ? "لم يحدث في السلسلة" : hist) + ". في " + y + " الفجوة " + sgn(p0 - c0, 1) +
            " مليار متر مكعب، ولو المعدلان كملوا زي آخر عشر سنين تبقى " + sgn(pH - cH, 1) + " في " + h +
            "، أي " + (Math.abs(pH - cH) > Math.abs(p0 - c0) ? "الفجوة بتتسع" : "الفجوة بتضيق") + ".",
            "Consumption first passed production in " + (hist === null ? "no year in the series" : hist) + ". In " + y + " the gap is " + sgn(p0 - c0, 1) +
            " bcm, and if both rates continue as in the last ten years it becomes " + sgn(pH - cH, 1) + " in " + h +
            ", so the gap is " + (Math.abs(pH - cH) > Math.abs(p0 - c0) ? "widening" : "narrowing") + ".")
    };
  }});

ana({ sec: "cross", inds: ["genren", "gen"],
  t: ["إسقاط المتجددة إلى 2040 وحصتها", "Projecting renewables to 2040 and their share"],
  s: ["إسقاط توليد المتجددة بمعدل آخر عشر سنين، وحصته من التوليد لو الإجمالي كمل بمعدله.", "Projecting renewable output at its last-ten-year rate, and its share if total generation keeps its own rate."],
  ex: { what: ["بيطبق معدل نمو المتجددة ومعدل نمو التوليد الكلي على 2040، ويطلع حصة المتجددة في السنة دي.",
               "It applies the renewable growth rate and the total generation growth rate to 2040 and computes the renewable share that year."],
        ana: ["زي ما تحسب نسبة فصول مكيفة بعد عشر سنين لو بنى المدرسة فصول جديدة بنفس السرعة: النسبة بتعتمد على السرعتين.",
              "Like working out the share of air-conditioned classrooms in ten years if the school keeps adding rooms: the share depends on both speeds."],
        where: ["EIA، السلسلتان <code>29-12</code> و<code>2-12</code> لمصر.", "EIA series <code>29-12</code> and <code>2-12</code> for Egypt."],
        why: ["الحصة هي الرقم اللي بيتابع به التحول، وإسقاطها بيقول هل المسار الحالي يكفي ولا محتاج تسريع.",
              "The share is how the transition is tracked, and projecting it says whether the current path is enough or needs speeding up."] },
  run: function () {
    var Lr = latest("genren", "EGY"), Lg = latest("gen", "EGY");
    if (!Lr || !Lg) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y = Math.min(Lr.y, Lg.y);
    var r0 = val("genren", "EGY", y), g0 = val("gen", "EGY", y);
    var gr = grow("genren", "EGY", y - 10, y), gg = grow("gen", "EGY", y - 10, y);
    if (gr === null || gg === null) return { html: note(t("المعدلات غير متاحة.", "The rates are not available.")) };
    var h = 2040, rH = r0 * Math.pow(1 + gr, h - y), gH = g0 * Math.pow(1 + gg, h - y);
    return {
      html: figs([[t("حصة المتجددة " + y, "Renewable share " + y), pct((r0 / g0) * 100, 1), "", "29-12 ÷ 2-12"],
                  [t("معدل المتجددة", "Renewable rate"), sgn(gr * 100, 1) + "%", t("في السنة", "per year"), (y - 10) + "→" + y],
                  [t("معدل الإجمالي", "Total rate"), sgn(gg * 100, 1) + "%", t("في السنة", "per year"), (y - 10) + "→" + y],
                  [t("حصة " + h, "Share " + h), pct((rH / gH) * 100, 1), "", t("إسقاط", "projection")]]) +
        note(t("إسقاط حسابي من البرنامج. بيفترض إن معدلي النمو ثابتين، وإن مفيش تغيير في تعريف المتجددة أو في سياسة الدعم.",
               "The app's arithmetic. It assumes both growth rates stay constant and that neither the renewable definition nor subsidy policy changes."), "proj"),
      f: "R(" + h + ") = " + fmt(r0, 1) + " × (1+" + gr.toFixed(5) + ")^" + (h - y) + " = " + fmt(rH, 1) + "\nG(" + h + ") = " + fmt(g0, 1) + " × (1+" + gg.toFixed(5) + ")^" + (h - y) + " = " + fmt(gH, 1) + "\nshare = " + (rH / gH * 100).toFixed(2) + "%",
      as: t("المعدلان محسوبان من نفس العشر سنوات، والحصة نتيجة قسمة إسقاطين، فبتجمع عدم اليقين في الاتنين.",
            "Both rates come from the same ten years, and the share is one projection divided by another, so it carries the uncertainty of both."),
      cn: t("حصة المتجددة في مصر " + pct((r0 / g0) * 100, 1) + " في " + y + "، ولو المعدلان كملوا زي آخر عشر سنين، تبقى " + pct((rH / gH) * 100, 1) +
            " في " + h + ". الفرق بيعتمد على الفرق بين معدل نمو المتجددة (" + sgn(gr * 100, 1) + "%) ومعدل نمو الإجمالي (" + sgn(gg * 100, 1) + "%).",
            "Egypt's renewable share is " + pct((r0 / g0) * 100, 1) + " in " + y + ", and if both rates continue as in the last ten years it becomes " + pct((rH / gH) * 100, 1) +
            " in " + h + ". The change depends on the gap between renewable growth (" + sgn(gr * 100, 1) + "%) and total growth (" + sgn(gg * 100, 1) + "%).")
    };
  }});

ana({ sec: "cross", inds: ["oilcons"],
  t: ["ثلاثة سيناريوهات لاستهلاك النفط في 2040", "Three scenarios for oil consumption in 2040"],
  s: ["نفس الأساس بثلاثة معدلات: صفر، ومعدل التاريخ، ومعدل أعلى بنقطتين.", "The same base at three rates: zero, the historical rate, and the historical rate plus two points."],
  ex: { what: ["بياخد آخر رقم لاستهلاك النفط، ويطبّق عليه ثلاثة معدلات مختلفة، ويطلع الرقم في 2040 لكل سيناريو.",
               "It takes the latest oil consumption value, applies three different rates, and gives the 2040 value for each scenario."],
        ana: ["زي ما تحسب ميزانية السفر بثلاث افتراضات: نفس السعر، وسعر أعلى، وسعر أعلى بكتير. القرار بيتاخد على مدى الاحتمالات.",
              "Like costing a trip under three assumptions: same price, higher price, much higher price. The decision rests on the range."],
        where: ["EIA، سلسلة <code>5-2</code> لمصر. المعدلات: 0%، ومعدل آخر عشر سنين، والمعدل + 2 نقطة.", "EIA series <code>5-2</code> for Egypt. Rates: 0%, the last ten years' rate, and that rate plus 2 points."],
        why: ["السيناريوهات بتوضح إن القرار مش على رقم واحد، وإن الفرق بين المسارات هو اللي يستاهل التخطيط.",
              "Scenarios show the decision does not rest on one number, and the spread between paths is what deserves planning."] },
  run: function () {
    var L = latest("oilcons", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var g = grow("oilcons", "EGY", L.y - 10, L.y);
    if (g === null) return { html: note(t("المعدل غير متاح.", "The rate is not available.")) };
    var rates = [0, g, g + 0.02], h = 2040;
    var vals = rates.map(function (r) { return L.v * Math.pow(1 + r, h - L.y); });
    return {
      html: figs(rates.map(function (r, i) {
        return [i === 0 ? t("ثبات", "Flat") : (i === 1 ? t("معدل التاريخ", "Historical") : t("التاريخ + 2 نقطة", "Historical + 2pt")),
                fmt(vals[i], 1), t("ألف ب/ي", "kb/d"), sgn(r * 100, 2) + "% / " + t("سنة", "yr")];
      })) +
        tbl([t("السيناريو", "Scenario"), t("المعدل السنوي", "Annual rate"), t("القيمة " + h, "Value " + h), t("الفرق عن " + L.y, "Change vs " + L.y)],
          rates.map(function (r, i) { return [String(i + 1), sgn(r * 100, 2) + "%", fmt(vals[i], 1), sgn(vals[i] - L.v, 1)]; })),
      f: "V(" + h + ") = " + fmt(L.v, 1) + " × (1 + r)^" + (h - L.y) + "  for r = 0%, " + (g * 100).toFixed(2) + "%, " + ((g + 0.02) * 100).toFixed(2) + "%",
      as: t("السيناريوهات اختيار من البرنامج، مش من EIA. كلها بتفترض نفس نقطة البداية ونفس المدة، والفرق بينها هو المعدل فقط.",
            "The scenarios are the app's choice, not EIA's. They all assume the same starting point and horizon, and differ only in the rate."),
      cn: t("في 2040، استهلاك النفط في مصر يبقى " + fmt(vals[0], 1) + " ألف برميل يومياً لو ثبت، و" + fmt(vals[1], 1) + " بمعدل التاريخ، و" + fmt(vals[2], 1) +
            " لو زاد نقطتين فوق التاريخ. الفرق بين الأول والتالت " + fmt(vals[2] - vals[0], 1) + " ألف برميل يومياً — وده حجم القرار.",
            "In 2040, Egypt's oil consumption is " + fmt(vals[0], 1) + " thousand barrels per day if flat, " + fmt(vals[1], 1) + " at the historical rate, and " + fmt(vals[2], 1) +
            " at two points above it. The spread between the first and third is " + fmt(vals[2] - vals[0], 1) + " thousand barrels per day, which is the size of the decision.")
    };
  }});

ana({ sec: "cross", inds: ["teprod", "tecons"],
  t: ["الاكتفاء الذاتي من الطاقة: كام سنة فوق 100%؟", "Energy self-sufficiency: how many years above 100%?"],
  s: ["نسبة إنتاج الطاقة إلى استهلاكها كل سنة، وعدد السنوات فوق 100%، وآخر نسبة.", "The ratio of energy production to consumption each year, the years above 100%, and the latest ratio."],
  ex: { what: ["بيقسم إنتاج الطاقة الكلي على استهلاكها الكلي في كل سنة، ويعد السنوات اللي النسبة فيها 100% أو أكتر.",
               "It divides total energy production by total energy consumption each year and counts the years at or above 100%."],
        ana: ["زي ما تجمع كل دخل البيت وتقسمه على كل مصروفه: فوق 100% البيت بيوفر، وتحته بيسحب من مدخرات.",
              "Like adding all household income and dividing by all spending: above 100% the household saves, below it draws on savings."],
        where: ["EIA، السلسلتان <code>44-1</code> و<code>44-2</code> لمصر، بوحدة مكافئ النفط.", "EIA series <code>44-1</code> and <code>44-2</code> for Egypt, in oil equivalent."],
        why: ["الرقم بيجمع كل مصادر الطاقة في رقم واحد، فبيقول إذا كان البلد مصدّراً صافياً للطاقة ولا مستورداً صافياً.",
              "It combines every energy source into one number, so it says whether the country is a net energy exporter or importer."] },
  run: function () {
    var ys = years("tecons", "EGY").filter(function (y) { return val("teprod", "EGY", y) !== null; });
    if (ys.length < 5) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var above = 0, rows = [];
    ys.forEach(function (y) {
      var r = ratio("teprod", "tecons", "EGY", y);
      if (r === null) return;
      if (r >= 1) above++;
      if (y === ys[0] || y === 2000 || y === 2010 || y === ys[ys.length - 1]) rows.push([String(y), fmt(val("teprod", "EGY", y), 1), fmt(val("tecons", "EGY", y), 1), pct(r * 100, 1)]);
    });
    var last = ratio("teprod", "tecons", "EGY", ys[ys.length - 1]);
    return {
      html: figs([[t("السنوات فوق 100%", "Years above 100%"), String(above), t("من " + ys.length, "of " + ys.length), "44-1 ÷ 44-2"],
                  [t("النسبة " + ys[ys.length - 1], "Ratio " + ys[ys.length - 1]), pct(last * 100, 1), "", "44-1 ÷ 44-2"]]) +
        tbl([t("السنة", "Year"), t("الإنتاج", "Production"), t("الاستهلاك", "Consumption"), t("النسبة", "Ratio")], rows),
      f: "ratio(y) = production_MTOE(y) ÷ consumption_MTOE(y)\nyears with ratio ≥ 100%: " + above + " of " + ys.length,
      as: t("الرقم إجمالي لكل المصادر، فمش بيقول أي وقود بالظبط بيغطي العجز. النسبة فوق 100% معناها فائض إجمالي، ومش معناها فائض في كل وقود.",
            "The figure covers all sources together, so it does not say which fuel covers a gap. Above 100% means an overall surplus, not a surplus in every fuel."),
      cn: t("مصر كانت مكتفية ذاتياً من الطاقة (100% أو أكتر) في " + above + " سنة من " + ys.length + "، وآخر نسبة " + pct(last * 100, 1) + " في " + ys[ys.length - 1] + ".",
            "Egypt was energy self-sufficient (100% or more) in " + above + " of " + ys.length + " years, and the latest ratio is " + pct(last * 100, 1) + " in " + ys[ys.length - 1] + ".")
    };
  }});

ana({ sec: "cross", inds: ["gascons", "gen"],
  t: ["الغاز والكهرباء: ارتباط بين الدول", "Gas and electricity: a cross-country association"],
  s: ["معامل ارتباط بين استهلاك الغاز وتوليد الكهرباء في آخر سنة، على الدول الاثنتي عشرة.", "The correlation between gas consumption and electricity generation in the latest year across the twelve countries."],
  ex: { what: ["بيرتب لكل دولة استهلاك الغاز وتوليد الكهرباء في آخر سنة، ويحسب معامل ارتباط بيرسون بينهم.",
               "For each country it pairs gas consumption with electricity generation in the latest year and computes the Pearson correlation."],
        ana: ["زي ما تلاحظ إن البيوت اللي بتستخدم غاز أكتر عندها كهرباء أكتر: العلاقة موجودة، لكنها مش دليل إن واحدة سبب التانية.",
              "Like noticing that houses using more gas also use more electricity: the association exists, but it is not proof one causes the other."],
        where: ["EIA، السلسلتان <code>26-2</code> و<code>2-12</code> لكل دولة في آخر سنة عندها.", "EIA series <code>26-2</code> and <code>2-12</code> for each country at its latest year."],
        why: ["الارتباط بيقول إذا كان الغاز والكهرباء بيتحركوا مع بعض في المنطقة، وده خلفية مهمة لأي نقاش عن أمن الكهرباء.",
              "The correlation says whether gas and electricity move together across the region, which is important background for any power-security discussion."] },
  run: function () {
    var pairs = [], rows = [];
    CTC.forEach(function (c) {
      var L = latest("gen", c);
      if (!L) return;
      var g = val("gascons", c, L.y);
      if (g === null) return;
      pairs.push([g, L.v]);
      rows.push([esc(cname(c)), fmt(g, 1), fmt(L.v, 1), String(L.y)]);
    });
    if (pairs.length < 4) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var r = pearson(pairs);
    return {
      html: figs([[t("معامل الارتباط", "Correlation"), r === null ? "—" : fmt(r, 2), "", "Pearson"],
                  [t("عدد الدول", "Countries"), String(pairs.length), "", ""],
                  [t("الاتجاه", "Direction"), r === null ? "—" : (r < 0 ? t("عكسي", "negative") : t("طردي", "positive")), "", ""]]) +
        tbl([t("الدولة", "Country"), t("غاز (مليار م³)", "Gas (bcm)"), t("كهرباء (ت.ك.و.س)", "Power (TWh)"), t("السنة", "Year")], rows),
      f: "r = Pearson( gas_consumption(c), generation(c) ) over " + pairs.length + " countries = " + (r === null ? "—" : r.toFixed(3)),
      as: t("مقطع عرضي لسنة واحدة، وكل دولة بسنتها. الارتباط مش سببية، والدول كبيرة ومختلفة في الحجم فالمعامل بيتأثر بالحجم.",
            "A one-year cross-section, each country at its own year. Correlation is not causation, and with countries of very different size the coefficient is driven by size."),
      cn: t("الارتباط بين استهلاك الغاز وتوليد الكهرباء " + (r === null ? "—" : fmt(r, 2)) + " على " + pairs.length + " دولة، " +
            (r === null ? "" : (r > 0.7 ? "وهو ارتباط قوي طردي" : (r > 0 ? "وهو ارتباط طردي" : "وهو ارتباط عكسي"))) +
            ". ده وصف لعلاقة، ومش دليل إن الغاز هو السبب الوحيد.",
            "The correlation between gas consumption and electricity generation is " + (r === null ? "—" : fmt(r, 2)) + " across " + pairs.length + " countries, " +
            (r === null ? "" : (r > 0.7 ? "a strong positive association" : (r > 0 ? "a positive association" : "a negative association"))) +
            ". It describes an association, not proof that gas is the only cause.")
    };
  }});
