/* ============================================================================
   Section 9 — The generation mix (74–81)
   What each grid is actually made of, how concentrated it is, and what
   replaced what. Mix shares are computed from the fuel-detail series.
   ========================================================================== */
sec("mix", "مزيج الكهرباء", "The generation mix");

ana({ sec: "mix", inds: ["gen", "gengas", "genoil", "gencoal", "genhydro", "gensolar", "genwind"],
  t: ["مزيج الكهرباء في مصر: تركيز عالٍ وبداية تنويع", "Egypt's electricity mix: heavy concentration, early diversification"],
  s: ["نصيب كل وقود من التوليد في آخر سنة مقابل 2000، ومؤشر تركيز المزيج (هيرفندال) في السنتين.",
      "Each fuel's share of generation in the latest year against 2000, and the mix concentration index (Herfindahl) in both years."],
  ex: { what: ["بيحسب نصيب كل وقود من إجمالي التوليد في سنتين، ويحسب مؤشر تركيز بيراوح من قريب من صفر (مزيج موزّع) لـ10000 (وقود واحد).",
               "It computes each fuel's share of total generation in two years, and a concentration index that runs from near zero (a spread mix) to 10,000 (a single fuel)."],
        ana: ["زي ما تحكم على تنوّع وجبات حد من عدد الأطباق ونصيب كل طبق: لو 90% من أكله أرز، مش مهم يقول إن عنده خمس أطباق.",
              "Like judging someone's diet by how much of it is one dish: if 90% of what they eat is rice, five dishes on the table mean little."],
        where: ["EIA، سلاسل <code>31-12</code> و<code>32-12</code> و<code>30-12</code> و<code>33-12</code> و<code>116-12</code> و<code>37-12</code> و<code>2-12</code> لمصر.",
               "EIA series <code>31-12</code>, <code>32-12</code>, <code>30-12</code>, <code>33-12</code>, <code>116-12</code>, <code>37-12</code> and <code>2-12</code> for Egypt."],
        why: ["التركيز العالي معناه إن أي تعطل في وقود واحد بيوصل للشبكة كلها، وإن أي تغير في سعره بيحدد تكلفة الكهرباء كلها.",
              "High concentration means a disruption in one fuel reaches the whole grid, and a price change in that fuel sets the cost of all electricity."] },
  run: function () {
    var L = latest("gen", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y1 = L.y, yb = 2000;
    var FU = [["gengas", t("غاز", "Gas")], ["genoil", t("منتجات بترولية", "Oil products")], ["gencoal", t("فحم", "Coal")],
              ["genhydro", t("مائية", "Hydro")], ["gensolar", t("شمسية", "Solar")], ["genwind", t("رياح", "Wind")]];
    function mixRows(y) {
      var g = val("gen", "EGY", y);
      return FU.map(function (f) {
        var v = val(f[0], "EGY", y);
        return { name: f[1], v: v, s: v === null ? null : v / g * 100 };
      });
    }
    var m1 = mixRows(y1), m0 = mixRows(yb);
    var h1 = hhiOf(m1.map(function (x) { return x.s; })), h0 = hhiOf(m0.map(function (x) { return x.s; }));
    var rows = m1.map(function (x, i) {
      return [x.name, fmt(m0[i].v, 1), pct(m0[i].s, 1), fmt(x.v, 1), pct(x.s, 1), sgn(x.s - m0[i].s, 1) + " " + t("نقطة", "pts")];
    });
    rows.push([{ html: "<b>" + t("الإجمالي", "Total") + "</b>" }, fmt(val("gen", "EGY", yb), 1), "100%", fmt(val("gen", "EGY", y1), 1), "100%", ""]);
    return {
      html: figs([[t("تركيز المزيج " + yb, "Mix concentration " + yb), fmt(h0, 0), t("من 10000", "of 10,000"), "هيرفندال"],
                  [t("تركيز المزيج " + y1, "Mix concentration " + y1), fmt(h1, 0), t("من 10000", "of 10,000"), "هيرفندال"],
                  [t("نصيب الغاز " + y1, "Gas share " + y1), pct(m1[0].s, 1), "", "31-12 ÷ 2-12"],
                  [t("التوليد " + y1, "Generation " + y1), fmt(val("gen", "EGY", y1), 1), "TWh", "2-12 · " + y1],
                  [t("عدد الوقود فوق 1%", "Fuels above 1%"), String(m1.filter(function (x) { return x.s > 1; }).length), "", t("محسوب", "computed")]]) +
        tbl([t("الوقود", "Fuel"), t("TWh " + yb, "TWh " + yb), t("النصيب", "Share"), t("TWh " + y1, "TWh " + y1), t("النصيب", "Share"), t("التغير", "Change")], rows),
      f: "share = fuel generation ÷ total generation × 100\nHHI = Σ(share)²  (10,000 = one fuel only)\n" +
        yb + ": HHI = " + fmt(h0, 0) + " · " + y1 + ": HHI = " + fmt(h1, 0),
      as: t("الوقود المفصّل بيبدأ من 1980 لبعض الدول ومن 2000 لمعظمها، فسنة المقارنة 2000. المجموع ممكن يقل شوية عن الإجمالي المنشور، والفرق موضّح في تحليل مخصص.",
            "Fuel detail starts in 1980 for some countries and 2000 for most, so 2000 is the comparison year. The parts can fall slightly short of the published total, and the difference has its own analysis."),
      cn: t("تركيز المزيج " + (h1 < h0 ? "نزل" : "طلع") + " من " + fmt(h0, 0) + " إلى " + fmt(h1, 0) + " من 10000 بين " + yb + " و" + y1 +
            "، والغاز لسه " + pct(m1[0].s, 1) + " من التوليد. " + m1.filter(function (x) { return x.s > 1; }).length +
            " وقود بس فوق 1%، فالشبكة عملياً على وقود واحد رئيسي مع مساندين صغيرين.",
            "Mix concentration " + (h1 < h0 ? "fell" : "rose") + " from " + fmt(h0, 0) + " to " + fmt(h1, 0) + " of 10,000 between " + yb + " and " + y1 +
            ", and gas is still " + pct(m1[0].s, 1) + " of generation. Only " + m1.filter(function (x) { return x.s > 1; }).length +
            " fuels are above 1%, so the grid runs on one main fuel with small supporters.")
    };
  }});

ana({ sec: "mix", inds: ["gengas", "genhydro", "gen"],
  t: ["الغاز حل مكان المائية: تغيّر ترتيب الوقود في مصر", "Gas replaced hydro: the fuel order changed in Egypt"],
  s: ["نصيب الغاز والمائية من التوليد في 1990 و2010 وآخر سنة، والسنة اللي الغاز عدّى فيها المائية.",
      "The gas and hydro shares of generation in 1990, 2010 and the latest year, and the year gas overtook hydro."],
  ex: { what: ["بيقارن نصيب الغاز بنصيب المائية في كل سنة، ويحدد أول سنة بقى الغاز فيها أكبر، ويقيس الفرق بين السنتين.",
               "It compares the gas share with the hydro share every year, finds the first year gas was larger, and measures the gap in the latest year."],
        ana: ["زي ما تلاحظ إن عربية بقت هي الأساسية في البيت والتانية بقت للطوارئ: مش اختفت، بس اتغير ترتيبها.",
              "Like noticing that one car became the household's main one and the other became the backup: it did not disappear, its rank changed."],
        where: ["EIA، سلاسل <code>31-12</code> و<code>33-12</code> و<code>2-12</code> لمصر.",
               "EIA series <code>31-12</code>, <code>33-12</code> and <code>2-12</code> for Egypt."],
        why: ["المائية بتعتمد على المياه ومحكومة بالجفاف، والغاز محكوم بالسعر والاستيراد. تغيّر الترتيب بيغيّر نوع المخاطر اللي الشبكة معرّضة لها.",
              "Hydro depends on water and is exposed to drought; gas depends on price and imports. The changed order changes the kind of risk the grid carries."] },
  run: function () {
    var ys = years("gen", "EGY").filter(function (y) { return val("gengas", "EGY", y) !== null && val("genhydro", "EGY", y) !== null; });
    if (ys.length < 5) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var y1 = ys[ys.length - 1], cross = null;
    ys.forEach(function (y) {
      if (!cross && sharePct("gengas", "gen", "EGY", y) > sharePct("genhydro", "gen", "EGY", y)) cross = y;
    });
    var rows = [];
    [ys[0], 1990, 2000, 2010, 2020, y1].forEach(function (y) {
      if (ys.indexOf(y) < 0) return;
      if (rows.some(function (r) { return r[0] === String(y); })) return;
      rows.push([String(y), pct(sharePct("gengas", "gen", "EGY", y), 1), pct(sharePct("genhydro", "gen", "EGY", y), 1),
        fmt(val("genhydro", "EGY", y), 1), fmt(val("gengas", "EGY", y), 1)]);
    });
    var gh0 = val("genhydro", "EGY", ys[0]), gh1 = val("genhydro", "EGY", y1);
    return {
      html: figs([[t("غاز " + ys[0], "Gas " + ys[0]), pct(sharePct("gengas", "gen", "EGY", ys[0]), 1), "", "31-12 ÷ 2-12"],
                  [t("مائية " + ys[0], "Hydro " + ys[0]), pct(sharePct("genhydro", "gen", "EGY", ys[0]), 1), "", "33-12 ÷ 2-12"],
                  [t("غاز " + y1, "Gas " + y1), pct(sharePct("gengas", "gen", "EGY", y1), 1), "", "31-12 ÷ 2-12"],
                  [t("مائية " + y1, "Hydro " + y1), pct(sharePct("genhydro", "gen", "EGY", y1), 1), "", "33-12 ÷ 2-12"],
                  [t("سنة عبور الغاز", "Gas overtook hydro"), cross ? String(cross) : t("لم تحدث", "not reached"), "", t("محسوب", "computed")],
                  [t("توليد المائية", "Hydro output"), fmt(gh1, 1), "TWh", "من " + fmt(gh0, 1) + " في " + ys[0]]]) +
        tbl([t("السنة", "Year"), t("نصيب الغاز", "Gas share"), t("نصيب المائية", "Hydro share"), t("مائية TWh", "Hydro TWh"), t("غاز TWh", "Gas TWh")], rows),
      f: "share = fuel generation ÷ total generation × 100\n" + y1 + ": gas " + fmt(val("gengas", "EGY", y1), 1) + " ÷ " + fmt(val("gen", "EGY", y1), 1) + " = " + pct(sharePct("gengas", "gen", "EGY", y1), 1) + "\n" +
        y1 + ": hydro " + fmt(val("genhydro", "EGY", y1), 1) + " ÷ " + fmt(val("gen", "EGY", y1), 1) + " = " + pct(sharePct("genhydro", "gen", "EGY", y1), 1),
      as: t("نصيب المائية نزل بسبب نمو التوليد الكلي، مش بالضرورة بسبب نقص المياه: التوليد المائي نفسه اتغير من " + fmt(gh0, 1) + " إلى " + fmt(gh1, 1) + " تيراواط ساعة.",
            "The hydro share fell because total generation grew, not necessarily because water fell: hydro output itself moved from " + fmt(gh0, 1) + " to " + fmt(gh1, 1) + " TWh."),
      cn: t("الغاز عدّى المائية سنة " + (cross || "—") + "، ونصيبه " + pct(sharePct("gengas", "gen", "EGY", y1), 1) + " في " + y1 + " مقابل " + pct(sharePct("genhydro", "gen", "EGY", y1), 1) + " للمائية. " +
            "توليد المائية نفسه " + (gh1 >= gh0 ? "زاد" : "نزل") + " من " + fmt(gh0, 1) + " إلى " + fmt(gh1, 1) + " تيراواط ساعة، فالتغير في النصيب سببه نمو الإجمالي مش نقص المياه وحده.",
            "Gas overtook hydro in " + (cross || "—") + ", and its share in " + y1 + " is " + pct(sharePct("gengas", "gen", "EGY", y1), 1) + " against " + pct(sharePct("genhydro", "gen", "EGY", y1), 1) + " for hydro. " +
            "Hydro output itself " + (gh1 >= gh0 ? "rose" : "fell") + " from " + fmt(gh0, 1) + " to " + fmt(gh1, 1) + " TWh, so the share moved with the growth of the total, not only with water.")
    };
  }});

ana({ sec: "mix", inds: ["gensolar", "genwind", "gen"],
  t: ["الشمس والرياح في مصر: من الصفر لحصة صغيرة بسرعة", "Solar and wind in Egypt: from zero to a small share, quickly"],
  s: ["التوليد من الشمس والرياح كل سنة، وأكبر زيادة سنوية، والسنة اللي النصيب عدّى فيها 5%.",
      "Solar and wind generation every year, the largest single-year jump, and the year their share passed 5%."],
  ex: { what: ["بيجمع توليد الشمس والرياح كل سنة، ويطلع نصيبه من التوليد، ويحدد أكبر قفزة سنوية وأول سنة عدّى فيها النصيب 5%.",
               "It adds solar and wind generation each year, computes their share of total generation, and finds the largest single-year jump and the first year the share passed 5%."],
        ana: ["زي ما تتابع نبتة بتكبر بسرعة بعد ما كانت بذرة: المهم مش حجمها النهارده، لكن سرعة نموها في آخر سنين.",
              "Like watching a plant that grows fast after being a seed: its size today matters less than how quickly it grew recently."],
        where: ["EIA، سلاسل <code>116-12</code> (شمسية) و<code>37-12</code> (رياح) و<code>2-12</code> (الإجمالي)، لمصر.",
               "EIA series <code>116-12</code> (solar), <code>37-12</code> (wind) and <code>2-12</code> (total), for Egypt."],
        why: ["الشمس والرياح هما الجزء اللي بيكبر بالسعر والتمويل، مش بالمياه ولا بالآبار، فسرعته هي المؤشر على جدية التحول.",
              "Solar and wind are the part that grows on price and finance rather than water or wells, so their speed is the signal of how serious the shift is."] },
  run: function () {
    var L = latest("gen", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y1 = L.y;
    function sw(y) { return (val("gensolar", "EGY", y) || 0) + (val("genwind", "EGY", y) || 0); }
    var ys = years("gen", "EGY").filter(function (y) { return y >= 2000; });
    var best = null;
    for (var i = 1; i < ys.length; i++) {
      var d = sw(ys[i]) - sw(ys[i - 1]);
      if (!best || d > best.d) best = { y: ys[i], d: d, from: sw(ys[i - 1]), to: sw(ys[i]) };
    }
    var s5 = firstYear("gen", "EGY", function (v, y) { return y >= 2000 && sw(y) / v * 100 >= 5; });
    var rows = [];
    [2000, 2010, 2015, 2018, 2019, 2020, y1].forEach(function (y) {
      if (ys.indexOf(y) < 0) return;
      if (rows.some(function (r) { return r[0] === String(y); })) return;
      rows.push([String(y), fmt(val("gensolar", "EGY", y), 2), fmt(val("genwind", "EGY", y), 2), fmt(sw(y), 2), pct(sw(y) / val("gen", "EGY", y) * 100, 1)]);
    });
    var g = grow("gen", "EGY", 2000, y1);
    return {
      html: figs([[t("شمس+رياح " + y1, "Solar+wind " + y1), fmt(sw(y1), 1), "TWh", "116-12 + 37-12"],
                  [t("نصيبها " + y1, "Their share " + y1), pct(sw(y1) / val("gen", "EGY", y1) * 100, 1), "", "÷ 2-12"],
                  [t("أكبر قفزة سنوية", "Largest annual jump"), sgn(best.d, 1), "TWh", String(best.y)],
                  [t("أول سنة فوق 5%", "First year above 5%"), s5 ? String(s5.y) : t("لم تحدث", "not yet"), "", t("محسوب", "computed")],
                  [t("الشمس وحدها " + y1, "Solar alone " + y1), fmt(val("gensolar", "EGY", y1), 1), "TWh", "116-12"]]) +
        tbl([t("السنة", "Year"), t("شمسية", "Solar"), t("رياح", "Wind"), t("المجموع", "Total"), t("النصيب", "Share")], rows),
      f: "sw(y) = solar(y) + wind(y)\nshare(y) = sw(y) ÷ generation(y) × 100\n" + y1 + ": (" + fmt(val("gensolar", "EGY", y1), 1) + " + " + fmt(val("genwind", "EGY", y1), 1) + ") ÷ " + fmt(val("gen", "EGY", y1), 1) + " = " + pct(sw(y1) / val("gen", "EGY", y1) * 100, 1),
      as: t("النصيب محسوب من التوليد الكلي، والتوليد الكلي نفسه بيكبر، فالنمو المطلق مش معناه نصيب أكبر بنفس السرعة.",
            "The share is of total generation, and the total itself grows, so absolute growth does not translate into an equally fast share gain."),
      cn: t("الشمس والرياح وصلت " + fmt(sw(y1), 1) + " تيراواط ساعة سنة " + y1 + "، أي " + pct(sw(y1) / val("gen", "EGY", y1) * 100, 1) + " من التوليد، وأكبر قفزة سنوية كانت " + best.y + " بـ" + fmt(best.d, 1) +
            " تيراواط ساعة. النصيب لسه صغير بالنسبة لحجم الشبكة، والرقم الحاكم هو سرعة الإضافة في السنين الجاية مش حجم النهارده.",
            "Solar and wind reached " + fmt(sw(y1), 1) + " TWh in " + y1 + ", which is " + pct(sw(y1) / val("gen", "EGY", y1) * 100, 1) + " of generation, with the largest single-year jump in " + best.y + " at " + fmt(best.d, 1) +
            " TWh. The share is still small for the size of the grid, and what governs is the speed of additions from here rather than today's volume.")
    };
  }});

ana({ sec: "mix", inds: ["genren", "gencoal", "gen"],
  t: ["تركيا: المتجددة عدّت الفحم — ومتى", "Türkiye: renewables passed coal — and when"],
  s: ["نصيب المتجددة ونصيب الفحم من التوليد سنة بسنة، وسنة العبور، والفارق النهارده.",
      "The renewable and coal shares of generation year by year, the crossing year, and today's gap."],
  ex: { what: ["بيقارن نصيب المتجددة بنصيب الفحم في كل سنة، ويطلع أول سنة المتجددة فيها أكبر، ويقيس الفارق الأخير.",
               "It compares the renewable share with the coal share each year, finds the first year renewables were larger, and measures the latest gap."],
        ana: ["زي ما تلاحظ إن دخل من مصدر جديد عدّى دخل المصدر القديم: مش معناه إن القديم وقف، لكن مركز الثقل اتغير.",
              "Like noticing that income from a new source passed the old one: the old one did not stop, but the centre of gravity moved."],
        where: ["EIA، سلاسل <code>29-12</code> و<code>30-12</code> و<code>2-12</code> لتركيا.",
               "EIA series <code>29-12</code>, <code>30-12</code> and <code>2-12</code> for Türkiye."],
        why: ["لحظة العبور هي اللحظة اللي فيها سياسة الكهرباء بتتغير: الدعم والاستثمار بيروحوا للنمو الجديد، والفحم بيبقى قضية إغلاق مش قضية توسّع.",
              "The crossing is the moment electricity policy turns: support and investment go to the new growth, and coal becomes a question of closure rather than expansion."] },
  run: function () {
    var ys = years("gen", "TUR").filter(function (y) { return val("genren", "TUR", y) !== null && val("gencoal", "TUR", y) !== null; });
    if (ys.length < 5) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var y1 = ys[ys.length - 1], cross = null, prev = null;
    ys.forEach(function (y) {
      var d = sharePct("genren", "gen", "TUR", y) - sharePct("gencoal", "gen", "TUR", y);
      if (prev !== null && prev < 0 && d >= 0) cross = y;
      prev = d;
    });
    var rows = [];
    [ys[0], 2010, 2015, 2020, 2022, 2023, 2024, y1].forEach(function (y) {
      if (ys.indexOf(y) < 0) return;
      if (rows.some(function (r) { return r[0] === String(y); })) return;
      rows.push([String(y), pct(sharePct("genren", "gen", "TUR", y), 1), pct(sharePct("gencoal", "gen", "TUR", y), 1),
        sgn(sharePct("genren", "gen", "TUR", y) - sharePct("gencoal", "gen", "TUR", y), 1) + " " + t("نقطة", "pts")]);
    });
    var d1 = sharePct("genren", "gen", "TUR", y1) - sharePct("gencoal", "gen", "TUR", y1);
    return {
      html: figs([[t("متجددة " + y1, "Renewables " + y1), pct(sharePct("genren", "gen", "TUR", y1), 1), "", "29-12 ÷ 2-12"],
                  [t("فحم " + y1, "Coal " + y1), pct(sharePct("gencoal", "gen", "TUR", y1), 1), "", "30-12 ÷ 2-12"],
                  [t("الفارق", "Gap"), sgn(d1, 1), t("نقطة", "points"), String(y1)],
                  [t("سنة العبور", "Crossing year"), cross ? String(cross) : t("لم تحدث", "not reached"), "", t("محسوب", "computed")],
                  [t("فحم " + ys[0], "Coal " + ys[0]), pct(sharePct("gencoal", "gen", "TUR", ys[0]), 1), "", String(ys[0])]]) +
        tbl([t("السنة", "Year"), t("متجددة", "Renewables"), t("فحم", "Coal"), t("الفرق", "Difference")], rows),
      f: "share = fuel generation ÷ total generation × 100\n" + y1 + ": renewables " + fmt(val("genren", "TUR", y1), 1) + " ÷ " + fmt(val("gen", "TUR", y1), 1) + " = " + pct(sharePct("genren", "gen", "TUR", y1), 1) + "\n" +
        y1 + ": coal " + fmt(val("gencoal", "TUR", y1), 1) + " ÷ " + fmt(val("gen", "TUR", y1), 1) + " = " + pct(sharePct("gencoal", "gen", "TUR", y1), 1),
      as: t("المتجددة هنا بتشمل المائية، والفحم وقود واحد. المقارنة بين نصيبين من نفس الإجمالي، فمش متأثرة بحجم التوليد.",
            "Renewables here include hydro, while coal is a single fuel. The comparison is between two shares of the same total, so it is not distorted by the size of generation."),
      cn: t("المتجددة عدّت الفحم في تركيا سنة " + (cross || "—") + "، وفي " + y1 + " بقى الفارق " + sgn(d1, 1) + " نقطة لصالح المتجددة (" +
            pct(sharePct("genren", "gen", "TUR", y1), 1) + " مقابل " + pct(sharePct("gencoal", "gen", "TUR", y1), 1) + "). الفحم لسه بيولّد " + fmt(val("gencoal", "TUR", y1), 1) +
            " تيراواط ساعة، يعني العبور في النصيب مش في الحجم.",
            "Renewables passed coal in Türkiye in " + (cross || "—") + ", and by " + y1 + " the gap is " + sgn(d1, 1) + " points in favour of renewables (" +
            pct(sharePct("genren", "gen", "TUR", y1), 1) + " against " + pct(sharePct("gencoal", "gen", "TUR", y1), 1) + "). Coal still generates " + fmt(val("gencoal", "TUR", y1), 1) +
            " TWh, so the crossing is in share, not in volume.")
    };
  }});

ana({ sec: "mix", inds: ["gencoal", "gensolar", "gen"],
  t: ["جنوب أفريقيا: شبكة على الفحم وبداية شمس", "South Africa: a coal grid and the start of solar"],
  s: ["نصيب الفحم من التوليد عبر السنين، وأول سنة ظهرت فيها الشمس، والفرق بين نصيب الفحم ونصيب الشمس.",
      "The coal share of generation across the years, the first year solar appeared, and the distance between the coal and solar shares."],
  ex: { what: ["بيحسب نصيب الفحم من التوليد كل سنة، ويطلع أول سنة فيها توليد شمسي، ويقيس الفجوة بين نصيب الفحم ونصيب الشمس.",
               "It computes the coal share of generation each year, finds the first year with any solar output, and measures the gap between the coal share and the solar share."],
        ana: ["زي ما تشوف مصنع قديم بيشغّل المدينة كلها وورشة جديدة جانبها: الورشة مش هتغطي المدينة، لكن وجودها بيغير حساب التكلفة.",
              "Like seeing an old plant that runs the whole town next to a new workshop: the workshop will not cover the town, but its presence changes the cost arithmetic."],
        where: ["EIA، سلاسل <code>30-12</code> و<code>116-12</code> و<code>2-12</code> لجنوب أفريقيا.",
               "EIA series <code>30-12</code>, <code>116-12</code> and <code>2-12</code> for South Africa."],
        why: ["جنوب أفريقيا هي أكبر مصدر انبعاثات في المجموعة من الكهرباء، فأي تغير في نصيب الفحم فيها بيبان في أرقام الكربون الإقليمية.",
              "South Africa is the group's largest source of power-sector emissions, so any change in its coal share shows up in regional carbon figures."] },
  run: function () {
    var ys = years("gen", "ZAF").filter(function (y) { return val("gencoal", "ZAF", y) !== null; });
    if (ys.length < 5) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var y1 = ys[ys.length - 1];
    var firstSolar = firstYear("gensolar", "ZAF", function (v) { return v > 0; });
    var peak = null, low = null;
    ys.forEach(function (y) {
      var s = sharePct("gencoal", "gen", "ZAF", y);
      if (!peak || s > peak.s) peak = { y: y, s: s };
      if (!low || s < low.s) low = { y: y, s: s };
    });
    var rows = [];
    [ys[0], 2010, 2015, 2020, y1].forEach(function (y) {
      if (ys.indexOf(y) < 0) return;
      if (rows.some(function (r) { return r[0] === String(y); })) return;
      rows.push([String(y), fmt(val("gencoal", "ZAF", y), 1), pct(sharePct("gencoal", "gen", "ZAF", y), 1),
        fmt(val("gensolar", "ZAF", y), 2), pct(sharePct("gensolar", "gen", "ZAF", y), 1)]);
    });
    return {
      html: figs([[t("نصيب الفحم " + y1, "Coal share " + y1), pct(sharePct("gencoal", "gen", "ZAF", y1), 1), "", "30-12 ÷ 2-12"],
                  [t("أعلى نصيب", "Peak share"), pct(peak.s, 1), "", String(peak.y)],
                  [t("أقل نصيب", "Lowest share"), pct(low.s, 1), "", String(low.y)],
                  [t("أول سنة شمس", "First solar year"), firstSolar ? String(firstSolar.y) : t("لا يوجد", "none"), "", t("محسوب", "computed")],
                  [t("نصيب الشمس " + y1, "Solar share " + y1), pct(sharePct("gensolar", "gen", "ZAF", y1), 1), "", "116-12 ÷ 2-12"]]) +
        tbl([t("السنة", "Year"), t("فحم TWh", "Coal TWh"), t("نصيبه", "Share"), t("شمس TWh", "Solar TWh"), t("نصيبها", "Share")], rows),
      f: "share = fuel generation ÷ total generation × 100\n" + y1 + ": coal " + fmt(val("gencoal", "ZAF", y1), 1) + " ÷ " + fmt(val("gen", "ZAF", y1), 1) + " = " + pct(sharePct("gencoal", "gen", "ZAF", y1), 1),
      as: t("الفحم في جنوب أفريقيا بيتحرق كمان في الصناعة مباشرة، مش في الكهرباء بس، فالنصيب ده للكهرباء وحدها.",
            "South African coal is also burned directly in industry, not only in power, so this share covers electricity alone."),
      cn: t("نصيب الفحم " + pct(sharePct("gencoal", "gen", "ZAF", y1), 1) + " في " + y1 + "، ونزل من أعلى نصيب " + pct(peak.s, 1) + " سنة " + peak.y + "، والشمس بدأت سنة " + (firstSolar ? firstSolar.y : "—") +
            " ووصلت " + pct(sharePct("gensolar", "gen", "ZAF", y1), 1) + ". يعني الفحم لسه بيمسك الشبكة، والبديل الجديد بيكبر من قاعدة صغيرة جداً.",
            "The coal share is " + pct(sharePct("gencoal", "gen", "ZAF", y1), 1) + " in " + y1 + ", down from a peak of " + pct(peak.s, 1) + " in " + peak.y + ", while solar started in " + (firstSolar ? firstSolar.y : "—") +
            " and reached " + pct(sharePct("gensolar", "gen", "ZAF", y1), 1) + ". Coal still holds the grid, and the new alternative is growing from a very small base.")
    };
  }});

ana({ sec: "mix", inds: ["genoil", "gengas", "gen"],
  t: ["السعودية: أكبر حرق للنفط في توليد الكهرباء", "Saudi Arabia: the group's largest oil burn in power"],
  s: ["نصيب النفط من التوليد في السعودية ومقارنته بمصر وتركيا، وحجم الكهرباء المولّدة من النفط بالمقارنة.",
      "The oil share of generation in Saudi Arabia against Egypt and Türkiye, and the volume of oil-fired electricity by comparison."],
  ex: { what: ["بيحسب نصيب توليد الكهرباء من المنتجات البترولية في السعودية، ويقارنه بدولتين تانيتين، ويقيس حجم التيراواط ساعة المولّدة من النفط.",
               "It computes the share of generation from oil products in Saudi Arabia, compares it with two other countries, and measures the terawatt-hours generated from oil."],
        ana: ["زي ما تشوف حد بيستخدم بنزين العربية عشان يشغّل مولد كهرباء البيت: ممكن، لكنه أغلى استخدام للوقود.",
              "Like seeing someone use their car's petrol to run the house generator: possible, but the most expensive use of that fuel."],
        where: ["EIA، سلاسل <code>32-12</code> و<code>31-12</code> و<code>2-12</code> للسعودية ومصر وتركيا.",
               "EIA series <code>32-12</code>, <code>31-12</code> and <code>2-12</code> for Saudi Arabia, Egypt and Türkiye."],
        why: ["كل تيراواط ساعة بتتولّد من نفط هي برميل مش بيتباع في السوق الدولي، فالنسبة دي بتقيس حجم النفط المحجوز للاستهلاك الداخلي.",
              "Every terawatt-hour generated from oil is a barrel not sold on the international market, so the share measures oil held back for domestic use."] },
  run: function () {
    var L = latest("gen", "SAU");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y1 = L.y;
    var sSAU = sharePct("genoil", "gen", "SAU", y1), sEGY = sharePct("genoil", "gen", "EGY", y1), sTUR = sharePct("genoil", "gen", "TUR", y1);
    var twhSAU = val("genoil", "SAU", y1), twhEGY = val("genoil", "EGY", y1);
    var ys = years("gen", "SAU").filter(function (y) { return val("genoil", "SAU", y) !== null; });
    var peak = null;
    ys.forEach(function (y) { var v = val("genoil", "SAU", y); if (!peak || v > peak.v) peak = { y: y, v: v }; });
    var rows = [];
    [ys[0], 2000, 2010, 2015, 2020, y1].forEach(function (y) {
      if (ys.indexOf(y) < 0) return;
      if (rows.some(function (r) { return r[0] === String(y); })) return;
      rows.push([String(y), fmt(val("genoil", "SAU", y), 1), fmt(val("gengas", "SAU", y), 1), pct(sharePct("genoil", "gen", "SAU", y), 1)]);
    });
    return {
      html: figs([[t("نفط في التوليد " + y1, "Oil in generation " + y1), pct(sSAU, 1), "", "32-12 ÷ 2-12"],
                  [t("مصر", "Egypt"), pct(sEGY, 1), "", "32-12 ÷ 2-12"],
                  [t("تركيا", "Türkiye"), pct(sTUR, 1), "", "32-12 ÷ 2-12"],
                  [t("توليد نفطي بالسعودية", "Oil-fired in Saudi Arabia"), fmt(twhSAU, 1), "TWh", String(y1)],
                  [t("أعلى سنة", "Peak year"), fmt(peak.v, 1), "TWh", String(peak.y)],
                  [t("مقابل مصر", "Against Egypt"), fmt(twhSAU - twhEGY, 1), "TWh", t("فرق", "difference")]]) +
        tbl([t("السنة", "Year"), t("نفط TWh", "Oil TWh"), t("غاز TWh", "Gas TWh"), t("نصيب النفط", "Oil share")], rows),
      f: "share = oil-fired generation ÷ total generation × 100\n" + y1 + ": " + fmt(twhSAU, 1) + " ÷ " + fmt(val("gen", "SAU", y1), 1) + " = " + pct(sSAU, 1),
      as: t("«المنتجات البترولية» في هذا الملف تشمل الديزل والوقود الثقيل المستخدم في المحطات، ومش بتفرّق بينهم. النسبة للكهرباء فقط، ومش شاملة حرق النفط في الصناعة أو النقل.",
            "“Oil products” here covers diesel and heavy fuel used at stations without separating them. The share is for electricity only, excluding oil burned in industry or transport."),
      cn: t("السعودية بتولّد " + pct(sSAU, 1) + " من كهربائها من منتجات بترولية سنة " + y1 + "، أي " + fmt(twhSAU, 1) + " تيراواط ساعة، مقابل " + pct(sEGY, 1) + " في مصر و" + pct(sTUR, 1) + " في تركيا. " +
            "الكمية السعودية وحدها أكبر من كمية مصر بـ" + fmt(twhSAU - twhEGY, 1) + " تيراواط ساعة، يعني حرق نفط في محطات بحجم شبكة كاملة.",
            "Saudi Arabia generated " + pct(sSAU, 1) + " of its electricity from oil products in " + y1 + ", which is " + fmt(twhSAU, 1) + " TWh, against " + pct(sEGY, 1) + " in Egypt and " + pct(sTUR, 1) + " in Türkiye. " +
            "The Saudi volume alone exceeds Egypt's by " + fmt(twhSAU - twhEGY, 1) + " TWh, an oil burn the size of a whole grid.")
    };
  }});

ana({ sec: "mix", inds: ["genren", "gensolar", "genwind", "gen"],
  t: ["شبكات صغيرة وقفزة متجددة: الأردن والمغرب", "Small grids, big renewable steps: Jordan and Morocco"],
  s: ["نصيب المتجددة والشمس والرياح في الأردن والمغرب، ومقارنته بمصر رغم أن الشبكتين أصغر بكثير.",
      "The renewable, solar and wind shares in Jordan and Morocco, against Egypt, even though both grids are far smaller."],
  ex: { what: ["بيحسب نصيب المتجددة والشمس والرياح من التوليد في الأردن والمغرب ومصر في آخر سنة، ويقارن النسب بالحجم المطلق.",
               "It computes the renewable, solar and wind shares of generation in Jordan, Morocco and Egypt in their latest years, and compares the shares with the absolute volumes."],
        ana: ["زي ما تلاقي بيت صغير بيسخّن بالطاقة الشمسية أكتر من عمارة كبيرة: النسبة في البيت الصغير أعلى، والكمية في العمارة أكبر.",
              "Like finding a small house heating with solar more than a large building: the share is higher in the small house, the volume larger in the building."],
        where: ["EIA، سلاسل <code>29-12</code> و<code>116-12</code> و<code>37-12</code> و<code>2-12</code> للثلاث دول.",
               "EIA series <code>29-12</code>, <code>116-12</code>, <code>37-12</code> and <code>2-12</code> for the three countries."],
        why: ["النسبة العالية في شبكة صغيرة بتتحقق أسرع، لكنها بتكشف مشكلة الشبكة: تخزين وقدرة احتياطية — وده اللي بتواجهه الشبكات الكبيرة بعدين.",
              "A high share is reached faster in a small grid, and it exposes the grid problem that follows: storage and backup capacity — which large grids meet later."] },
  run: function () {
    var rows = [], picks = ["JOR", "MAR", "EGY"];
    picks.forEach(function (c) {
      var L = latest("gen", c);
      if (!L || !L.v) return;
      rows.push({ c: c, y: L.y, gen: L.v, ren: sharePct("genren", "gen", c, L.y), sol: sharePct("gensolar", "gen", c, L.y), win: sharePct("genwind", "gen", c, L.y) });
    });
    if (rows.length < 3) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var eg = rows.filter(function (r) { return r.c === "EGY"; })[0];
    var jor = rows.filter(function (r) { return r.c === "JOR"; })[0];
    var mar = rows.filter(function (r) { return r.c === "MAR"; })[0];
    return {
      html: figs([[t("متجددة الأردن", "Jordan renewables"), pct(jor.ren, 1), "", String(jor.y)],
                  [t("متجددة المغرب", "Morocco renewables"), pct(mar.ren, 1), "", String(mar.y)],
                  [t("متجددة مصر", "Egypt renewables"), pct(eg.ren, 1), "", String(eg.y)],
                  [t("شمس الأردن", "Jordan solar"), pct(jor.sol, 1), "", "116-12 ÷ 2-12"],
                  [t("رياح المغرب", "Morocco wind"), pct(mar.win, 1), "", "37-12 ÷ 2-12"],
                  [t("توليد مصر ÷ الأردن", "Egypt ÷ Jordan generation"), fmt(eg.gen / jor.gen, 1), t("ضعف", "times"), t("محسوب", "computed")]]) +
        tbl([t("الدولة", "Country"), t("السنة", "Year"), t("التوليد TWh", "Generation TWh"), t("متجددة", "Renewables"), t("شمسية", "Solar"), t("رياح", "Wind")],
          rows.map(function (r) { return [cname(r.c), String(r.y), fmt(r.gen, 1), pct(r.ren, 1), pct(r.sol, 1), pct(r.win, 1)]; })),
      f: "share = fuel generation ÷ total generation × 100\n" + rows.map(function (r) {
        return cname(r.c) + ": renewables " + fmt(val("genren", r.c, r.y), 1) + " ÷ " + fmt(r.gen, 1) + " = " + pct(r.ren, 1);
      }).join("\n"),
      as: t("السنوات مختلفة لكل دولة (آخر سنة متاحة). المتجددة بتشمل المائية، والأردن والمغرب عندهم مائية قليلة، فالنسبة عندهم شمس ورياح بالأساس.",
            "Each country uses its own latest year. Renewables include hydro, and Jordan and Morocco have little hydro, so their shares are essentially solar and wind."),
      cn: t("الأردن وصل " + pct(jor.ren, 1) + " متجددة والمغرب " + pct(mar.ren, 1) + " ومصر " + pct(eg.ren, 1) + ". شبكة مصر أكبر من شبكة الأردن " + fmt(eg.gen / jor.gen, 1) +
            " مرة، فالنسبة الأقل عندها مش فشل: نفس الكمية المضافة على شبكة أكبر بتدي نسبة أصغر. الفرق الحقيقي إن الأردن والمغرب وصلا لنسبة عالية بشمس ورياح بالأساس، ومصر لسه المائية فيها أكبر مكوّن متجدد.",
            "Jordan reached " + pct(jor.ren, 1) + " renewables, Morocco " + pct(mar.ren, 1) + " and Egypt " + pct(eg.ren, 1) + ". Egypt's grid is " + fmt(eg.gen / jor.gen, 1) +
            " times Jordan's, so its lower share is not failure: the same addition on a larger grid gives a smaller share. The real difference is that Jordan and Morocco got there mainly on solar and wind, while hydro is still Egypt's largest renewable component.")
    };
  }});

ana({ sec: "mix", inds: ["gen", "gengas", "genoil", "gencoal", "genren"],
  t: ["مجموع الوقود مقابل الإجمالي: الفرق اللي مش موضّح", "Fuel parts against the total: the unexplained difference"],
  s: ["مجموع توليد الوقود المفصّل مقابل التوليد الكلي المنشور، لكل دولة في آخر سنة، وأكبر فرق ونسبته.",
      "The sum of the detailed fuel generation against the published total, for each country in its latest year, with the largest difference and its share."],
  ex: { what: ["بيجمع توليد الغاز والنفط والفحم والمتجددة، ويقارنه بالإجمالي المنشور، ويطلع الفرق لكل دولة.",
               "It adds gas, oil, coal and renewable generation, compares the sum with the published total, and reports the difference for each country."],
        ana: ["زي ما تجمع فئات مصروف وتلاقي المجموع مش مطابق للإجمالي: فيه بند ناقص أو تصنيف مختلف، ومش دايماً غلط — بس لازم تعرفه.",
              "Like adding up spending categories and finding the total does not match: a line is missing or classified differently, which is not always an error, but you need to know it."],
        where: ["EIA، سلاسل <code>31-12</code> و<code>32-12</code> و<code>30-12</code> و<code>29-12</code> مقابل <code>2-12</code>، آخر سنة متاحة.",
               "EIA series <code>31-12</code>, <code>32-12</code>, <code>30-12</code> and <code>29-12</code> against <code>2-12</code>, latest available year."],
        why: ["لو الفرق كبير، أي تحليل بيستخدم الأجزاء لازم يقول إنه مش شايف كل التوليد، وأي نسبة محسوبة من الأجزاء مش هتوصل 100%.",
              "A large difference means any analysis built on the parts is not seeing all generation, and any share computed from the parts will not add to 100%."] },
  run: function () {
    var rows = [], worst = null;
    CTC.forEach(function (c) {
      var L = latest("gen", c);
      if (!L || !L.v) return;
      var parts = sumOf(["gengas", "genoil", "gencoal", "genren"], c, L.y);
      if (parts === null) return;
      var d = L.v - parts;
      rows.push({ c: c, y: L.y, tot: L.v, parts: parts, d: d, pct: d / L.v * 100 });
      if (!worst || Math.abs(d) > Math.abs(worst.d)) worst = { c: c, y: L.y, d: d, pct: d / L.v * 100 };
    });
    if (rows.length < 4) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    rows.sort(function (a, b) { return Math.abs(b.d) - Math.abs(a.d); });
    var over = rows.filter(function (r) { return Math.abs(r.pct) >= 1; }).length;
    var eg = rows.filter(function (r) { return r.c === "EGY"; })[0];
    return {
      html: figs([[t("أكبر فرق", "Largest difference"), sgn(worst.d, 1) + " · " + cname(worst.c), "TWh", String(worst.y)],
                  [t("نسبته", "Its share"), pct(worst.pct, 1), "", t("من الإجمالي", "of total")],
                  [t("دول بفرق ≥ 1%", "Countries at ≥ 1%"), String(over), t("من " + rows.length, "of " + rows.length), t("محسوب", "computed")],
                  [t("فرق مصر", "Egypt's difference"), eg ? sgn(eg.d, 2) : "—", "TWh", eg ? String(eg.y) : ""],
                  [t("فرق مصر %", "Egypt's share"), eg ? pct(eg.pct, 2) : "—", "", eg ? String(eg.y) : ""]]) +
        tbl([t("الدولة", "Country"), t("السنة", "Year"), t("الإجمالي", "Total"), t("مجموع الوقود", "Fuel parts"), t("الفرق", "Difference"), t("النسبة", "Share")],
          rows.map(function (r) { return [cname(r.c), String(r.y), fmt(r.tot, 1), fmt(r.parts, 1), sgn(r.d, 2), pct(r.pct, 2)]; })),
      f: "difference = total generation − (gas + oil + coal + renewables)\n" + cname(worst.c) + ": " + fmt(worst.tot, 1) + " − " + fmt(worst.parts, 1) + " = " + sgn(worst.d, 2) + " TWh",
      as: t("«المتجددة» هنا بتشمل المائية، فمجموع الوقود مش بيع دبل كاونت. الفرق المتوقع إنه وقود مش مفصّل (مثل حرق النفايات) أو فاقد تصنيف.",
            "Renewables here include hydro, so the sum does not double-count. The expected content of the difference is a fuel without its own series (such as waste) or a classification gap."),
      cn: t("مجموع الوقود المفصّل بيقل عن الإجمالي المنشور في " + over + " دولة من " + rows.length + " بفرق 1% أو أكتر، وأكبر فرق " + sgn(worst.d, 1) + " تيراواط ساعة في " + cname(worst.c) +
            " (" + pct(worst.pct, 1) + "). في مصر الفرق " + (eg ? sgn(eg.d, 2) + " تيراواط ساعة أي " + pct(eg.pct, 2) : "—") + "، فالأجزاء بتفسّر التوليد كله تقريباً.",
            "The detailed fuels fall short of the published total in " + over + " of " + rows.length + " countries by 1% or more, with the largest difference " + sgn(worst.d, 1) + " TWh in " + cname(worst.c) +
            " (" + pct(worst.pct, 1) + "). In Egypt the difference is " + (eg ? sgn(eg.d, 2) + " TWh, or " + pct(eg.pct, 2) : "—") + ", so the parts explain almost all generation.")
    };
  }});
