/* ============================================================================
   Section 4 — Coal and reserves
   ========================================================================== */
sec("coal", "الفحم والاحتياطيات", "Coal and reserves");

ana({ sec: "coal", inds: ["coalprod"],
  t: ["الفحم في مصر: إنتاج توقف", "Coal in Egypt: production stopped"],
  s: ["سنة أعلى إنتاج، وآخر سنة فيها إنتاج، وعدد السنوات اللي كان فيها إنتاج.", "The peak production year, the last year with any output, and how many years had output."],
  ex: { what: ["بيلاقي أعلى قيمة إنتاج فحم لمصر وسنتها، وآخر سنة فيها إنتاج أكبر من صفر، ويعد السنوات اللي فيها إنتاج.",
               "It finds Egypt's highest coal output and its year, the last year with output above zero, and counts the years with output."],
        ana: ["زي ما تشوف آخر مرة اشتغلت فيها ماكينة في مصنع: الرقم بيقول متى توقفت، مش ليه.",
              "Like finding the last time a factory machine ran: the number says when it stopped, not why."],
        where: ["EIA، سلسلة <code>7-1</code> لمصر، ألف طن متري.", "EIA series <code>7-1</code> for Egypt, thousand metric tons."],
        why: ["توقف الإنتاج معناه إن أي فحم بيتستهلك في مصر بييجي من بره، وده بيغيّر حساب الأمن والانبعاثات.",
              "Stopping production means any coal consumed in Egypt comes from abroad, which changes both the security and the emissions picture."] },
  run: function () {
    var ys = years("coalprod", "EGY");
    if (!ys.length) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var peak = null, lastPos = null, pos = 0;
    ys.forEach(function (y) {
      var v = val("coalprod", "EGY", y);
      if (!peak || v > peak.v) peak = { y: y, v: v };
      if (v > 0.001) { pos++; lastPos = y; }
    });
    var L = latest("coalprod", "EGY");
    return {
      html: figs([[t("سنة أعلى إنتاج", "Peak year"), fmt(peak.v, 0), t("ألف طن", "kt"), String(peak.y)],
                  [t("آخر سنة بإنتاج", "Last year with output"), lastPos === null ? t("لا يوجد", "none") : String(lastPos), "", t("أكبر من صفر", "above zero")],
                  [t("آخر رقم", "Latest value"), fmt(L.v, 1), t("ألف طن", "kt"), String(L.y)],
                  [t("سنوات فيها إنتاج", "Years with output"), String(pos), t("من " + ys.length, "of " + ys.length), "7-1"]]),
      f: "peak = max V(y) = " + fmt(peak.v, 0) + " at " + peak.y + "\nlast year with V(y) > 0: " + (lastPos === null ? "none" : lastPos),
      as: t("القيمة صفر منشورة كصفر، مش فراغ. الفرق مهم: الفراغ معناه «مفيش رقم»، والصفر معناه «مفيش إنتاج».",
            "A published zero is a zero, not a gap. The difference matters: a gap means “no number”, a zero means “no output”."),
      cn: t("أعلى إنتاج فحم لمصر كان " + fmt(peak.v, 0) + " ألف طن في " + peak.y + "، وآخر سنة فيها إنتاج " + (lastPos === null ? "—" : lastPos) +
            ". بعد كده الرقم صفر منشور، يعني مفيش إنتاج فحم مسجل في مصر.",
            "Egypt's highest coal output was " + fmt(peak.v, 0) + " thousand tons in " + peak.y + ", and the last year with output was " + (lastPos === null ? "—" : lastPos) +
            ". After that the published value is zero, meaning no recorded coal output in Egypt.")
    };
  }});

ana({ sec: "coal", inds: ["coalprod", "coalcons"],
  t: ["الفحم: استهلاك بدون إنتاج", "Coal: consumption without production"],
  s: ["الاستهلاك والإنتاج في آخر سنة، والفرق بينهما كنسبة من الاستهلاك.", "Consumption and production in the latest year, and the gap as a share of consumption."],
  ex: { what: ["بيقارن استهلاك الفحم بإنتاجه في آخر سنة، ويطلع الفرق ونسبته من الاستهلاك.",
               "It compares coal consumption with production in the latest year and gives the gap and its share of consumption."],
        ana: ["زي ما تلاحظ إنك بتستهلك كهرباء أكتر من اللي بتولده من ألواح السطح: الباقي جاي من الشبكة.",
              "Like noticing you use more electricity than your rooftop panels make: the rest comes from the grid."],
        where: ["EIA، السلسلتان <code>7-1</code> و<code>7-2</code> لمصر.", "EIA series <code>7-1</code> and <code>7-2</code> for Egypt."],
        why: ["الفحم المستورد بيحرك انبعاثات مصر من غير ما يظهر في أي رقم إنتاج محلي، وده اللي بيتجاهله أي تحليل بيبص على الإنتاج بس.",
              "Imported coal moves Egypt's emissions without showing up in any domestic production figure, which any production-only analysis misses."] },
  run: function () {
    var L = latest("coalcons", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y = L.y, p = val("coalprod", "EGY", y);
    if (p === null) return { html: note(t("لا توجد بيانات إنتاج لنفس السنة.", "No production data for the same year.")) };
    return {
      html: figs([[t("الاستهلاك " + y, "Consumption " + y), fmt(L.v, 0), t("ألف طن", "kt"), "7-2 · " + y],
                  [t("الإنتاج " + y, "Production " + y), fmt(p, 0), t("ألف طن", "kt"), "7-1 · " + y],
                  [t("الفرق", "Gap"), fmt(L.v - p, 0), t("ألف طن", "kt"), t("محسوب", "computed")],
                  [t("نسبته من الاستهلاك", "Share of consumption"), pct(((L.v - p) / L.v) * 100, 1), "", t("محسوب", "computed")]]) +
        cap(t("الفرق مش صافي واردات بالضرورة: التغير في المخزون بيدخل في الحساب، وEIA مش بتنشر مخزون الفحم في هذه المجموعة.",
              "The gap is not necessarily net imports: stock changes enter the arithmetic, and EIA does not publish coal stocks in this dataset.")),
      f: "gap = consumption − production = " + fmt(L.v, 0) + " − " + fmt(p, 0) + " = " + fmt(L.v - p, 0) + " thousand tons",
      as: t("الاتنين بنفس الوحدة ونفس المصدر. الفرق بيفترض إن المخزون ثابت، وده مش مضمون.",
            "Both in the same unit from the same source. The gap assumes constant stocks, which is not guaranteed."),
      cn: t("مصر استهلكت " + fmt(L.v, 0) + " ألف طن فحم في " + y + " وأنتجت " + fmt(p, 0) + "، يعني " + pct(((L.v - p) / L.v) * 100, 1) +
            " من الاستهلاك مش من إنتاج محلي.",
            "Egypt consumed " + fmt(L.v, 0) + " thousand tons of coal in " + y + " and produced " + fmt(p, 0) + ", so " + pct(((L.v - p) / L.v) * 100, 1) +
            " of consumption was not domestically produced.")
    };
  }});

ana({ sec: "coal", inds: ["coalprod", "coalres"],
  t: ["جنوب أفريقيا: فحم برصيد", "South Africa: coal with a balance"],
  s: ["إنتاج جنوب أفريقيا وحصتها من مجموع الاثنتي عشرة، واحتياطيها المنشور.", "South Africa's output, its share of the twelve-country sum, and its published reserves."],
  ex: { what: ["بيطلع إنتاج جنوب أفريقيا من الفحم، وحصتها من مجموع الدول الاثنتي عشرة، واحتياطيها في آخر سنة.",
               "It reports South Africa's coal output, its share of the twelve-country sum, and its reserves in the latest year."],
        ana: ["زي ما تقارن مخزون تاجر فحم في السوق: بيع كام النهارده، وفاضل عنده كام.",
              "Like comparing a coal merchant's stock: how much sold today, how much is left."],
        where: ["EIA، السلاسل <code>7-1</code> و<code>7-6</code> لجنوب أفريقيا والدول الأخرى.", "EIA series <code>7-1</code> and <code>7-6</code> for South Africa and the other countries."],
        why: ["جنوب أفريقيا أكبر منتج فحم في المجموعة، ورقمها بيحدد شكل المقارنة كلها.",
              "South Africa is the largest coal producer in the group, and its number sets the shape of the whole comparison."] },
  run: function () {
    var rows = rankAt("coalprod", 9999);
    if (rows.length < 3) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var total = rows.reduce(function (s, r) { return s + r.v; }, 0);
    var za = rows.filter(function (r) { return r.cty === "ZAF"; })[0];
    var res = latest("coalres", "ZAF");
    return {
      html: figs([[t("إنتاج جنوب أفريقيا", "South Africa's output"), fmt(za.v, 0), t("ألف طن", "kt"), "7-1 · " + za.y],
                  [t("حصة جنوب أفريقيا", "South Africa's share"), pct((za.v / total) * 100, 1), "", t("من مجموع الاثنتي عشرة", "of the twelve")],
                  [t("ترتيبها", "Its rank"), za.rank + " / " + rows.length, "", t("الأعلى أولاً", "highest first")],
                  [t("احتياطيها", "Its reserves"), res ? fmt(res.v, 0) : "—", t("مليون طن قصير", "million short tons"), res ? "7-6 · " + res.y : "—"]]) +
        tbl([t("الدولة", "Country"), t("ألف طن", "kt"), t("السنة", "Year")], rows.map(function (r) { return [esc(cname(r.cty)), fmt(r.v, 0), String(r.y)]; })),
      f: "share = V(ZAF) ÷ Σ V over the twelve = " + fmt(za.v, 0) + " ÷ " + fmt(total, 0) + " = " + ((za.v / total) * 100).toFixed(1) + "%",
      as: t("كل دولة بآخر سنة عندها، والمجموع بيخص الاثنتي عشرة في البرنامج. الاحتياطي بوحدة مليون طن قصير، والإنتاج بألف طن متري، فالوحدتان مختلفتان.",
            "Each country at its own latest year, and the sum covers the app's twelve countries. Reserves are in million short tons while production is in thousand metric tons, so the units differ."),
      cn: t("جنوب أفريقيا أنتجت " + fmt(za.v, 0) + " ألف طن فحم (" + za.y + ")، أي " + pct((za.v / total) * 100, 1) + " من مجموع الاثنتي عشرة، والمرتبة " + za.rank +
            ". احتياطيها المنشور " + (res ? fmt(res.v, 0) + " مليون طن قصير (" + res.y + ")" : "—") + ".",
            "South Africa produced " + fmt(za.v, 0) + " thousand tons of coal (" + za.y + "), " + pct((za.v / total) * 100, 1) + " of the twelve-country sum, ranking " + za.rank +
            ". Its published reserves are " + (res ? fmt(res.v, 0) + " million short tons (" + res.y + ")" : "—") + ".")
    };
  }});

ana({ sec: "coal", inds: ["coalres", "coalprod"],
  t: ["سنوات الاحتياطي المتبقية", "Years of reserves left"],
  s: ["الاحتياطي مقسوماً على الإنتاج السنوي، بعد توحيد الوحدات، لأربع دول.", "Reserves divided by annual production after unit conversion, for four countries."],
  ex: { what: ["بيحوّل الاحتياطي والإنتاج لوحدة واحدة، ويقسم الاحتياطي على الإنتاج، ويطلع عدد السنوات اللي يكفي فيها الاحتياطي لو الإنتاج فضل ثابت.",
               "It converts reserves and production to one unit, divides reserves by production, and gives the years the reserves would last at constant output."],
        ana: ["زي ما تحسب كام يوم يكفي فيهم مخزون الأكل لو أكلت نفس الكمية كل يوم.",
              "Like working out how many days your food stock lasts if you eat the same amount every day."],
        where: ["EIA، السلسلتان <code>7-6</code> (مليون طن قصير) و<code>7-1</code> (ألف طن متري). التحويل: 1 طن متري = 1.10231 طن قصير.",
               "EIA series <code>7-6</code> (million short tons) and <code>7-1</code> (thousand metric tons). Conversion: 1 metric ton = 1.10231 short tons."],
        why: ["الرقم بسيط ومفهوم، وبيتحول بسرعة لقرار: كم سنة تقدر تعتمد على الفحم المحلي؟",
              "The number is simple and understood quickly, and turns straight into a decision: for how many years can domestic coal be relied on?"] },
  run: function () {
    var out = [];
    ["ZAF", "TUR", "EGY", "ISR"].forEach(function (c) {
      var r = latest("coalres", c), p = latest("coalprod", c);
      if (!r || !p || !p.v) return;
      var resST = r.v * 1e6;                 /* million short tons -> short tons */
      var prodST = p.v * 1000 * 1.10231;     /* thousand metric tons -> short tons */
      out.push({ c: c, years: resST / prodST, res: r.v, prod: p.v, yr: r.y, py: p.y });
    });
    if (!out.length) return { html: note(t("لا توجد بيانات كافية.", "No data.")) };
    return {
      html: tbl([t("الدولة", "Country"), t("الاحتياطي (مليون طن قصير)", "Reserves (million short tons)"), t("الإنتاج (ألف طن متري)", "Production (thousand metric tons)"),
                 t("سنوات متبقية", "Years left")],
        out.map(function (o) { return [esc(cname(o.c)), fmt(o.res, 0), fmt(o.prod, 0), fmt(o.years, 1)]; })) +
        note(t("الرقم مش عمر المنجم: هو عدد السنوات لو الإنتاج فضل ثابت والاحتياطي ماتغيرش. أي زيادة في الإنتاج بتنقص السنوات، وأي مراجعة في الاحتياطي بتغيرها فجأة.",
               "This is not the life of the mine: it is the number of years if output stays constant and reserves do not change. Higher output shortens it, and a reserves revision changes it abruptly.")),
      f: "years = reserves_short_tons ÷ (production_metric_tons × 1.10231)\nZAF: " + (out[0] ? (out[0].res * 1e6).toExponential(3) + " ÷ " + (out[0].prod * 1000 * 1.10231).toExponential(3) + " = " + out[0].years.toFixed(1) : "—"),
      as: t("التحويل 1.10231 معامل وحدات ثابت (طن متري إلى طن قصير)، وليس تقديراً. الإنتاج والاحتياطي من نفس السنة المنشورة لكل دولة.",
            "The 1.10231 factor is a fixed unit conversion (metric ton to short ton), not an estimate. Production and reserves come from each country's published year."),
      cn: t(out.map(function (o) { return cname(o.c) + ": " + fmt(o.years, 1) + " سنة"; }).join(" · ") +
            ". الفرق بين الدول مش في حجم الفحم بس، لكن في نسبة الإنتاج للاحتياطي.",
            out.map(function (o) { return cname(o.c) + ": " + fmt(o.years, 1) + " years"; }).join(" · ") +
            ". The difference between countries is not only the size of the reserve but the ratio of output to it.")
    };
  }});

ana({ sec: "coal", inds: ["coalres"],
  t: ["الاحتياطي بيتحرك بقفزات، مش كل سنة", "Reserves move in steps, not every year"],
  s: ["عدد القيم المختلفة في السلسلة، وأكبر قفزة بين سنة وسنة، وسنتها، لمصر وجنوب أفريقيا.", "The number of distinct values in the series, the largest year-on-year jump and its year, for Egypt and South Africa."],
  ex: { what: ["بيعد القيم المختلفة في سلسلة الاحتياطي، ويلاقي أكبر قفزة بين سنة واللي قبلها، ويطلع نسبتها.",
               "It counts the distinct values in the reserves series, finds the largest year-on-year jump, and gives its size."],
        ana: ["زي ما تلاحظ إن رصيد البنك ثابت شهور وبعدين بيتغير مرة واحدة: ده مش دخل شهري، ده تحديث.",
              "Like noticing a bank balance stays flat for months and then changes once: that is not monthly income, that is an update."],
        where: ["EIA، سلسلة <code>7-6</code>، 2008–2025.", "EIA series <code>7-6</code>, 2008–2025."],
        why: ["لما تحسب سنوات الاحتياطي، لازم تعرف إن الرقم ده مراجعة محاسبية مش قياس سنوي، فالقفزة مش اكتشاف جديد بالضرورة.",
              "When you compute years of reserves you must know the figure is an accounting revision, not an annual measurement, so a jump is not necessarily a new discovery."] },
  run: function () {
    function steps(c) {
      var ys = years("coalres", c);
      if (ys.length < 3) return null;
      var vals = {}, jumps = [];
      ys.forEach(function (y) { vals[val("coalres", c, y)] = 1; });
      for (var i = 1; i < ys.length; i++) {
        var p = val("coalres", c, ys[i - 1]), v = val("coalres", c, ys[i]);
        if (p) jumps.push({ y: ys[i], d: v - p, r: (v - p) / p });
      }
      jumps.sort(function (a, b) { return Math.abs(b.d) - Math.abs(a.d); });
      return { distinct: Object.keys(vals).length, n: ys.length, jump: jumps[0] };
    }
    var e = steps("EGY"), z = steps("ZAF");
    if (!e || !z) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    return {
      html: tbl([t("الدولة", "Country"), t("سنوات", "Years"), t("قيم مختلفة", "Distinct values"), t("أكبر قفزة", "Largest jump"), t("سنتها", "Its year"), t("نسبتها", "Its size")], [
          [esc(cname("EGY")), String(e.n), String(e.distinct), fmt(e.jump.d, 0), String(e.jump.y), sgn(e.jump.r * 100, 0) + "%"],
          [esc(cname("ZAF")), String(z.n), String(z.distinct), fmt(z.jump.d, 0), String(z.jump.y), sgn(z.jump.r * 100, 0) + "%"]]),
      f: "distinct = number of different published values in " + e.n + " years\nlargest jump = max |V(y) − V(y−1)|",
      as: t("الفحص بيفترض إن الاحتياطي المفروض يتغير ببطء. القيم المتكررة سنين وسنين معناها إن السلسلة مراجعات، مش قياس سنوي.",
            "The check assumes reserves should change slowly. Values repeated for years mean the series carries revisions, not annual measurement."),
      cn: t("سلسلة احتياطي الفحم فيها " + e.distinct + " قيمة مختلفة في " + e.n + " سنة لمصر، و" + z.distinct + " لجنوب أفريقيا. أكبر قفزة لمصر " +
            fmt(e.jump.d, 0) + " مليون طن قصير في " + e.jump.y + "، و" + fmt(z.jump.d, 0) + " لجنوب أفريقيا في " + z.jump.y +
            ". يعني الرقم بيتحدث بقرار، مش بيتقاس كل سنة.",
            "The coal reserves series has " + e.distinct + " distinct values in " + e.n + " years for Egypt and " + z.distinct + " for South Africa. The largest jump for Egypt is " +
            fmt(e.jump.d, 0) + " million short tons in " + e.jump.y + ", and " + fmt(z.jump.d, 0) + " for South Africa in " + z.jump.y +
            ". The figure is updated by decision, not measured every year.")
    };
  }});

ana({ sec: "coal", inds: ["coalcons_mtoe", "tecons"],
  t: ["حصة الفحم من إجمالي الطاقة", "Coal's share of total energy"],
  s: ["استهلاك الفحم بوحدة مكافئ النفط مقسوماً على إجمالي الطاقة، لمصر وجنوب أفريقيا وآخر سنة مشتركة.", "Coal consumption in oil-equivalent divided by total energy, for Egypt and South Africa in the latest common year."],
  ex: { what: ["بيقسم استهلاك الفحم (بوحدة موحّدة) على إجمالي الطاقة في نفس السنة للبلدين.",
               "It divides coal consumption (in a common unit) by total energy in the same year for both countries."],
        ana: ["زي ما تحسب نسبة الفحم من وقود البيت: نسبة صغيرة في بيت، وكبيرة في بيت تاني، وده اللي بيفرق في الانبعاثات.",
              "Like working out coal's share of a household's fuel: small in one house, large in another, and that is what changes the emissions."],
        where: ["EIA، السلسلة <code>7-2</code> بوحدة MTOE مقسومة على <code>44-2</code>.", "EIA series <code>7-2</code> in MTOE divided by <code>44-2</code>."],
        why: ["الفحم أعلى وقود في الكربون لكل وحدة طاقة، فحصته بتفسر الفرق في كثافة الكربون بين البلدين.",
              "Coal is the highest-carbon fuel per unit of energy, so its share explains the difference in carbon intensity between the two."] },
  run: function () {
    var L = latest("tecons", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y = L.y;
    var e = ratio("coalcons_mtoe", "tecons", "EGY", y), z = ratio("coalcons_mtoe", "tecons", "ZAF", y);
    return {
      html: figs([[t("مصر " + y, "Egypt " + y), e === null ? "—" : pct(e * 100, 1), "", "7-2 ÷ 44-2"],
                  [t("جنوب أفريقيا " + y, "South Africa " + y), z === null ? "—" : pct(z * 100, 1), "", "7-2 ÷ 44-2"],
                  [t("الفرق", "Difference"), (e === null || z === null) ? "—" : pct((z - e) * 100, 1), t("نقطة", "points"), t("محسوب", "computed")]]),
      f: "share = coal_consumption_MTOE ÷ total_energy_MTOE\nEGY: " + fmt(val("coalcons_mtoe", "EGY", y), 2) + " ÷ " + fmt(val("tecons", "EGY", y), 2) + " = " + (e === null ? "—" : (e * 100).toFixed(2) + "%"),
      as: t("الاتنين بوحدة EIA الموحّدة. حصة الفحم بتقيس الوزن في المزيج، ومش بتقيس كفاءة الحرق.",
            "Both in EIA's common unit. The coal share measures weight in the mix, not combustion efficiency."),
      cn: t("الفحم شكّل " + (e === null ? "—" : pct(e * 100, 1)) + " من إجمالي الطاقة في مصر و" + (z === null ? "—" : pct(z * 100, 1)) + " في جنوب أفريقيا سنة " + y +
            ". الفرق ده هو أهم سبب في اختلاف الانبعاثات لكل وحدة طاقة بين البلدين.",
            "Coal made up " + (e === null ? "—" : pct(e * 100, 1)) + " of total energy in Egypt and " + (z === null ? "—" : pct(z * 100, 1)) + " in South Africa in " + y +
            ". That gap is the main reason the two countries' emissions per unit of energy differ.")
    };
  }});
