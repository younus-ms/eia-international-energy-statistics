/* ============================================================================
   Section 8 — Intensity and efficiency (66–73)
   How much carbon, how much fuel and how much capacity each unit of output
   takes, and how that changed. Ratios are computed from published pairs; the
   assumption behind each conversion is printed with the formula.
   ========================================================================== */
sec("intensity", "الكثافة والكفاءة", "Intensity and efficiency");

ana({ sec: "intensity", inds: ["co2", "tecons"],
  t: ["كثافة الكربون في الطاقة المصرية: هل الطاقة بقت أنظف؟", "The carbon intensity of Egypt's energy: has it got cleaner?"],
  s: ["طن ثاني أكسيد الكربون لكل طن مكافئ مستهلك، ونصيب تغير الكثافة ونصيب تغير حجم الطاقة في نمو الانبعاثات.",
      "Tonnes of CO2 per tonne of oil equivalent consumed, and how much of the emissions growth came from more energy against a dirtier mix."],
  ex: { what: ["بيقسم انبعاثات ثاني أكسيد الكربون على إجمالي استهلاك الطاقة في نفس السنة، ويطلع كثافة الكربون، وبعدين يفكك نمو الانبعاثات بين نمو حجم الطاقة وتغير الكثافة.",
               "It divides CO2 emissions by total energy consumption in the same year to get carbon intensity, then splits emissions growth into the part from more energy and the part from a dirtier or cleaner mix."],
        ana: ["زي ما تقيس كمية الدخان لكل لتر بنزين بيتحرق: لو الدخان زاد، إما لأنك حرقت بنزين أكتر، أو لأن البنزين نفسه بقى أسوأ.",
              "Like measuring the smoke per litre of fuel burned: if the smoke rose, either you burned more fuel or the fuel itself got worse."],
        where: ["EIA، سلسلة <code>4008-8</code> (انبعاثات الوقود الأحفوري) و<code>44-2</code> (إجمالي استهلاك الطاقة)، لمصر.",
               "EIA series <code>4008-8</code> (fossil-fuel CO2) and <code>44-2</code> (total energy consumption), for Egypt."],
        why: ["لو الكثافة نزلت، معناها إن النمو جاي من طاقة أنضف نسبياً، ولو طلعت، معناها إن كل وحدة طاقة بقت تطلع كربون أكتر — وده اللي بيحدد كلفة أي التزام مناخي.",
              "Falling intensity means growth is coming from relatively cleaner energy; rising intensity means each unit of energy emits more — and that sets the cost of any climate commitment."] },
  run: function () {
    var L = latest("tecons", "EGY"), F = earliest("tecons", "EGY");
    if (!L || !F || F.y === L.y) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var i0 = ratio("co2", "tecons", "EGY", F.y), i1 = ratio("co2", "tecons", "EGY", L.y);
    if (i0 === null || i1 === null) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var c0 = val("co2", "EGY", F.y), c1 = val("co2", "EGY", L.y), e0 = val("tecons", "EGY", F.y), e1 = val("tecons", "EGY", L.y);
    var gC = c1 / c0 - 1, gE = e1 / e0 - 1, gI = i1 / i0 - 1;
    var rows = [];
    [F.y, 1990, 2000, 2010, 2015, 2020, L.y].forEach(function (y) {
      if (val("tecons", "EGY", y) === null || val("co2", "EGY", y) === null) return;
      if (rows.some(function (r) { return r[0] === String(y); })) return;
      rows.push([String(y), fmt(val("co2", "EGY", y), 1), fmt(val("tecons", "EGY", y), 1), fmt(ratio("co2", "tecons", "EGY", y), 3)]);
    });
    return {
      html: figs([[t("الكثافة " + F.y, "Intensity " + F.y), fmt(i0, 3), t("طن/طن مكافئ", "t/toe"), "4008-8 ÷ 44-2"],
                  [t("الكثافة " + L.y, "Intensity " + L.y), fmt(i1, 3), t("طن/طن مكافئ", "t/toe"), "4008-8 ÷ 44-2"],
                  [t("تغير الكثافة", "Intensity change"), sgn(gI * 100, 1) + "%", "", t("محسوب", "computed")],
                  [t("نمو الطاقة", "Energy growth"), sgn(gE * 100, 1) + "%", "", "44-2"],
                  [t("نمو الانبعاثات", "Emissions growth"), sgn(gC * 100, 1) + "%", "", "4008-8"]]) +
        tbl([t("السنة", "Year"), t("الانبعاثات (مليون طن)", "Emissions (Mt)"), t("الطاقة (مليون طن مكافئ)", "Energy (MTOE)"), t("الكثافة", "Intensity")], rows),
      f: "intensity(y) = CO2(y) ÷ energy(y)\n" + F.y + ": " + fmt(c0, 1) + " ÷ " + fmt(e0, 1) + " = " + fmt(i0, 3) + "\n" +
        L.y + ": " + fmt(c1, 1) + " ÷ " + fmt(e1, 1) + " = " + fmt(i1, 3) + "\n" +
        "(1 + " + (gE * 100).toFixed(1) + "%) × (1 + " + (gI * 100).toFixed(1) + "%) = " + ((1 + gE) * (1 + gI) * 100 - 100).toFixed(1) + "% = emissions growth",
      as: t("الانبعاثات هنا من حرق الوقود الأحفوري فقط، ومش شاملة الزراعة وتغير استخدام الأراضي. الاستهلاك الكلي بالطن المكافئ، والكثافة مش كثافة الكهرباء.",
            "Emissions here are from fossil-fuel combustion only, excluding agriculture and land-use change. Energy is total consumption in oil equivalent, and this is not the intensity of electricity."),
      cn: t("كثافة الكربون في الطاقة المصرية " + (gI < 0 ? "نزلت" : "طلعت") + " من " + fmt(i0, 3) + " إلى " + fmt(i1, 3) + " طن لكل طن مكافئ بين " + F.y + " و" + L.y +
            " (" + sgn(gI * 100, 1) + "%). الانبعاثات زادت " + sgn(gC * 100, 1) + "%، والطاقة زادت " + sgn(gE * 100, 1) + "%، يعني " +
            (Math.abs(gC) > Math.abs(gE) ? "النمو في الانبعاثات أسرع من نمو الطاقة، والسبب الأساسي زيادة كمية الطاقة مش تغير المزيج" : "نمو الطاقة فسّر معظم نمو الانبعاثات، والمزيج تحسّن تحسناً محدوداً") + ".",
            "The carbon intensity of Egypt's energy " + (gI < 0 ? "fell" : "rose") + " from " + fmt(i0, 3) + " to " + fmt(i1, 3) + " tonnes per tonne of oil equivalent between " + F.y + " and " + L.y +
            " (" + sgn(gI * 100, 1) + "%). Emissions grew " + sgn(gC * 100, 1) + "% and energy grew " + sgn(gE * 100, 1) + "%, so " +
            (Math.abs(gC) > Math.abs(gE) ? "emissions grew faster than energy, and the main driver is the amount of energy rather than a change in the mix" : "energy growth explains most of the emissions growth, and the mix improved only modestly") + ".")
    };
  }});

ana({ sec: "intensity", inds: ["co2", "gen"],
  t: ["انبعاثات كل كيلوواط ساعة: ترتيب الدول وتنبيه على الطريقة", "Emissions per kilowatt-hour: the ranking and a warning about the method"],
  s: ["كيلوجرام ثاني أكسيد الكربون لكل كيلوواط ساعة مولّد في آخر سنة لكل دولة، والدول اللي الرقم فيها مضلّل لأنها بتستورد كهرباء.",
      "Kilograms of CO2 per kilowatt-hour generated in each country's latest year, and the countries where the number misleads because they import electricity."],
  ex: { what: ["بيقسم انبعاثات الدولة على كهربائها المولّدة، ويطلع كجم لكل كيلوواط ساعة، ويرتّب الدول، ويعلّم اللي كهرباؤها المولّدة أقل من استهلاكها بفارق كبير.",
               "It divides a country's emissions by its own generation to get kilograms per kilowatt-hour, ranks the countries, and flags those whose generation is far below consumption."],
        ana: ["زي ما تحسب استهلاك عربية من البنزين اللي حطته فيها: لو بتشارك العربية مع حد، الحساب بيطلع غلط لأن فيه مشاوير مش بتاعتك.",
              "Like working out a car's fuel use from the petrol you put in: if you share the car, the number is wrong because some trips are not yours."],
        where: ["EIA، سلسلتا <code>4008-8</code> و<code>2-12</code> لكل دولة، آخر سنة متاحة للاثنتين.",
               "EIA series <code>4008-8</code> and <code>2-12</code> for each country, the latest year available for both."],
        why: ["الرقم ده هو اللي بيقارن بيه الناس شبكات الكهرباء، ولازم تعرف امتى يبقى قياس حقيقي وامتى يبقى أثر حسابي.",
              "This is the number people use to compare grids, and you need to know when it measures something real and when it is an artefact of the arithmetic."] },
  run: function () {
    var rows = [];
    CTC.forEach(function (c) {
      var L = latest("gen", c);
      if (!L || !L.v) return;
      var co2 = val("co2", c, L.y);
      if (co2 === null) return;
      var g = co2 / L.v; /* Mt CO2 per TWh = kg/kWh */
      var e = latest("eleccons", c);
      var imp = e ? (L.v - e.v) / L.v * 100 : null;
      rows.push({ c: c, y: L.y, g: g, gen: L.v, gapPct: imp });
    });
    if (rows.length < 4) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    rows.sort(function (a, b) { return b.g - a.g; });
    var med = median(rows.map(function (r) { return r.g; }));
    var flagged = rows.filter(function (r) { return r.gapPct !== null && r.gapPct > 15; });
    var eg = rows.filter(function (r) { return r.c === "EGY"; })[0];
    return {
      html: figs([[t("وسيط الدول", "Median"), fmt(med, 2), t("كجم/ك.و.س", "kg/kWh"), t("محسوب", "computed")],
                  [t("أعلى دولة", "Highest"), fmt(rows[0].g, 2) + " · " + cname(rows[0].c), t("كجم/ك.و.س", "kg/kWh"), String(rows[0].y)],
                  [t("أقل دولة", "Lowest"), fmt(rows[rows.length - 1].g, 2) + " · " + cname(rows[rows.length - 1].c), t("كجم/ك.و.س", "kg/kWh"), String(rows[rows.length - 1].y)],
                  [t("مصر", "Egypt"), eg ? fmt(eg.g, 2) : "—", t("كجم/ك.و.س", "kg/kWh"), eg ? String(eg.y) : ""],
                  [t("دول بتستورد كهرباء", "Electricity importers"), String(flagged.length), "", t("فرق > 15%", "gap > 15%")]]) +
        tbl([t("الدولة", "Country"), t("السنة", "Year"), t("التوليد (TWh)", "Generation (TWh)"), t("الانبعاثات (Mt)", "Emissions (Mt)"),
             t("كجم/ك.و.س", "kg/kWh"), t("التوليد ناقص الاستهلاك", "Generation minus consumption")],
          rows.map(function (r) {
            return [cname(r.c), String(r.y), fmt(r.gen, 1), fmt(val("co2", r.c, r.y), 1), fmt(r.g, 2),
              r.gapPct === null ? "—" : pct(r.gapPct, 1)];
          })) +
        (flagged.length ? note(t("<b>تنبيه:</b> في " + flagged.length + " دولة (" + flagged.map(function (r) { return cname(r.c); }).join(" · ") +
          ") التوليد المحلي أقل من الاستهلاك بفارق كبير، يعني جزء من الكهرباء مستورد، فالقسمة بتحسب انبعاثات الدولة على كهرباء أقل من اللي بتستهلكه فعلاً والرقم بيطلع أعلى من الحقيقة.",
          "<b>Warning:</b> in " + flagged.length + " countr" + (flagged.length === 1 ? "y" : "ies") + " (" + flagged.map(function (r) { return cname(r.c); }).join(" · ") +
          ") domestic generation is far below consumption, meaning part of the electricity is imported, so dividing national emissions by less generation than the country actually uses pushes the figure above the truth.")) : ""),
      f: "kg/kWh = CO2 (Mt) ÷ generation (TWh)\n" + rows.slice(0, 3).map(function (r) {
        return cname(r.c) + ": " + fmt(val("co2", r.c, r.y), 1) + " ÷ " + fmt(r.gen, 1) + " = " + fmt(r.g, 2);
      }).join("\n"),
      as: t("الانبعاثات هنا من حرق الوقود الأحفوري كله، مش من محطات الكهرباء بس: الرقم بيقيس كثافة كربون الاقتصاد لكل وحدة كهرباء مولّدة، وده تقريب وليس قياساً لمحطة.",
            "Emissions here are all fossil-fuel combustion, not power stations alone: the figure measures the economy's carbon per unit of electricity generated, which is an approximation, not a station measurement."),
      cn: t("وسيط الدول " + fmt(med, 2) + " كجم لكل كيلوواط ساعة، وأعلى دولة " + cname(rows[0].c) + " بـ" + fmt(rows[0].g, 2) + " وأقلها " + cname(rows[rows.length - 1].c) + " بـ" + fmt(rows[rows.length - 1].g, 2) +
            ". مصر " + (eg ? fmt(eg.g, 2) : "—") + " كجم، أي " + (eg ? (eg.g > med ? "أعلى" : "أقل") + " من الوسيط بـ" + fmt(Math.abs(eg.g - med), 2) : "—") +
            ". الأرقام المتطرفة في " + flagged.length + " دولة سببها استيراد الكهرباء مش مزيج توليد، ومينفعش تُقارن بغيرها من غير تصحيح.",
            "The median is " + fmt(med, 2) + " kg/kWh; the highest is " + cname(rows[0].c) + " at " + fmt(rows[0].g, 2) + " and the lowest " + cname(rows[rows.length - 1].c) + " at " + fmt(rows[rows.length - 1].g, 2) +
            ". Egypt is " + (eg ? fmt(eg.g, 2) : "—") + " kg, " + (eg ? (eg.g > med ? "above" : "below") + " the median by " + fmt(Math.abs(eg.g - med), 2) : "—") +
            ". The extreme values in " + flagged.length + " countries come from imported electricity rather than the generation mix, and must not be compared with the others without correction.")
    };
  }});

ana({ sec: "intensity", inds: ["gen", "eleccons"],
  t: ["الكهرباء المولّدة اللي مش بتوصل: الفاقد والاستهلاك الذاتي", "Generated electricity that never arrives: losses and own use"],
  s: ["الفرق بين التوليد والاستهلاك الصافي بالتيراواط ساعة ونسبته، عبر السنين.",
      "The gap between generation and net consumption in terawatt-hours and as a share, across the years."],
  ex: { what: ["بيطرح الكهرباء المستهلكة من المولّدة كل سنة، ويطلع الفرق بالوحدة وكنسبة، ويقارن أول سنة بآخر سنة.",
               "It subtracts net consumption from generation each year, gives the difference in units and as a share, and compares the first year with the latest."],
        ana: ["زي ما تقارن اللي اتحط في الخزان باللي وصل للصنابير: الفرق ضايع في المواسير، ومش مستخدم في أي حاجة.",
              "Like comparing what went into the tank with what reached the taps: the difference leaked in the pipes and was not used for anything."],
        where: ["EIA، سلسلتا <code>2-12</code> (التوليد) و<code>2-2</code> (الاستهلاك الصافي)، مليار كيلوواط ساعة.",
               "EIA series <code>2-12</code> (generation) and <code>2-2</code> (net consumption), billion kWh."],
        why: ["كل تيراواط ساعة فاقد معناه محطة كاملة بتتحرق من غير فايدة، وده أرخص مصدر «طاقة إضافية» متاح قبل أي محطة جديدة.",
              "Every lost terawatt-hour is a power station burning fuel for nothing, and it is the cheapest source of “extra” energy available before any new plant."] },
  run: function () {
    var L = latest("eleccons", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var ys = years("gen", "EGY").filter(function (y) { return val("eleccons", "EGY", y) !== null; });
    if (ys.length < 5) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var y0 = ys[0], y1 = ys[ys.length - 1];
    function loss(y) { return val("gen", "EGY", y) - val("eleccons", "EGY", y); }
    function lossPct(y) { return loss(y) / val("gen", "EGY", y) * 100; }
    var rows = [];
    [y0, 1990, 2000, 2010, 2015, 2020, y1].forEach(function (y) {
      if (ys.indexOf(y) < 0) return;
      if (rows.some(function (r) { return r[0] === String(y); })) return;
      rows.push([String(y), fmt(val("gen", "EGY", y), 1), fmt(val("eleccons", "EGY", y), 1), fmt(loss(y), 1), pct(lossPct(y), 1)]);
    });
    var worst = null;
    ys.forEach(function (y) { var p = lossPct(y); if (!worst || p > worst.p) worst = { y: y, p: p }; });
    return {
      html: figs([[t("الفاقد " + y0, "Losses " + y0), fmt(loss(y0), 1), "TWh", pct(lossPct(y0), 1)],
                  [t("الفاقد " + y1, "Losses " + y1), fmt(loss(y1), 1), "TWh", pct(lossPct(y1), 1)],
                  [t("الزيادة", "Increase"), sgn(loss(y1) - loss(y0), 1), "TWh", y0 + "→" + y1],
                  [t("أعلى نسبة", "Highest share"), pct(worst.p, 1), "", String(worst.y)],
                  [t("التوليد " + y1, "Generation " + y1), fmt(val("gen", "EGY", y1), 1), "TWh", "2-12 · " + y1]]) +
        tbl([t("السنة", "Year"), t("التوليد", "Generation"), t("الاستهلاك", "Consumption"), t("الفرق", "Difference"), t("النسبة", "Share")], rows),
      f: "loss(y) = generation(y) − net consumption(y)\n" + y1 + ": " + fmt(val("gen", "EGY", y1), 1) + " − " + fmt(val("eleccons", "EGY", y1), 1) + " = " + fmt(loss(y1), 1) + " TWh\n" +
        "share = " + fmt(loss(y1), 1) + " ÷ " + fmt(val("gen", "EGY", y1), 1) + " = " + pct(lossPct(y1), 1),
      as: t("الفرق ده هو مجموع فاقد الشبكة والاستهلاك الذاتي للمحطات، والملف مش بيفصلهم. مش معناه سرقة ولا فساد، ومش معناه كفاءة شبكة بالضرورة.",
            "This difference is network losses plus stations' own use together, and the file does not separate them. It does not imply theft or corruption, and it does not by itself measure grid efficiency."),
      cn: t("الفاقد والاستهلاك الذاتي زاد من " + fmt(loss(y0), 1) + " تيراواط ساعة في " + y0 + " إلى " + fmt(loss(y1), 1) + " في " + y1 +
            "، أي من " + pct(lossPct(y0), 1) + " إلى " + pct(lossPct(y1), 1) + " من التوليد. لو النسبة رجعت لمستوى " + y0 + " بس، الفرق كان هيساوي " +
            fmt(val("gen", "EGY", y1) * lossPct(y0) / 100, 1) + " تيراواط ساعة، أي توفير " + fmt(loss(y1) - val("gen", "EGY", y1) * lossPct(y0) / 100, 1) + " تيراواط ساعة من غير أي محطة جديدة.",
            "Losses and own use rose from " + fmt(loss(y0), 1) + " TWh in " + y0 + " to " + fmt(loss(y1), 1) + " in " + y1 +
            ", from " + pct(lossPct(y0), 1) + " to " + pct(lossPct(y1), 1) + " of generation. If the share merely returned to its " + y0 + " level, the difference would be " +
            fmt(val("gen", "EGY", y1) * lossPct(y0) / 100, 1) + " TWh, saving " + fmt(loss(y1) - val("gen", "EGY", y1) * lossPct(y0) / 100, 1) + " TWh with no new plant.")
    };
  }});

ana({ sec: "intensity", inds: ["gen", "cap"],
  t: ["عامل القدرة: المحطات بقت بتشتغل أقل من طاقتها", "Capacity factor: the plants are working below their rating"],
  s: ["التوليد مقسوماً على أقصى توليد ممكن من القدرة المركّبة، ونمو القدرة مقابل نمو التوليد.",
      "Generation divided by the maximum the installed capacity could produce, and capacity growth against generation growth."],
  ex: { what: ["بيحوّل القدرة المركّبة (جيجاوات) لأقصى توليد سنوي ممكن (ساعات السنة × القدرة)، ويقسم التوليد الفعلي عليه، ويقارن سنتين.",
               "It converts installed capacity (gigawatts) into the maximum annual generation possible (hours in a year times capacity), divides actual generation by it, and compares two years."],
        ana: ["زي ما تقيس كام ساعة في اليوم عربية الأجرة شغالة فعلاً بالنسبة لعدد الساعات اللي ممكن تشتغل فيها.",
              "Like measuring how many hours a day a taxi actually works against the hours it could work."],
        where: ["EIA، سلسلتا <code>2-12</code> (التوليد) و<code>2-7</code> (القدرة المركّبة)، لمصر.",
               "EIA series <code>2-12</code> (generation) and <code>2-7</code> (installed capacity), for Egypt."],
        why: ["عامل قدرة نازل معناه إن الاستثمار في قدرة جديدة بيكبر أسرع من الطلب اللي بيسدده، أو إن في وحدات واقفة — والاتنين بيكلفوا فلوس.",
              "A falling capacity factor means investment in new capacity is outrunning the demand that pays for it, or that units sit idle; both cost money."] },
  run: function () {
    var L = latest("cap", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var ys = years("cap", "EGY").filter(function (y) { return capFactor("EGY", y) !== null; });
    if (ys.length < 5) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var y1 = ys[ys.length - 1];
    var peak = null, worst = null;
    ys.forEach(function (y) {
      var f = capFactor("EGY", y);
      if (!peak || f > peak.f) peak = { y: y, f: f };
      if (!worst || f < worst.f) worst = { y: y, f: f };
    });
    var yb = ys.indexOf(2010) >= 0 ? 2010 : ys[0];
    var gCap = grow("cap", "EGY", yb, y1), gGen = grow("gen", "EGY", yb, y1);
    var rows = [];
    [ys[0], 1990, 2000, 2010, 2015, 2020, y1].forEach(function (y) {
      if (ys.indexOf(y) < 0) return;
      if (rows.some(function (r) { return r[0] === String(y); })) return;
      rows.push([String(y), fmt(val("cap", "EGY", y), 1), fmt(val("gen", "EGY", y), 1), pct(capFactor("EGY", y), 1)]);
    });
    return {
      html: figs([[t("عامل القدرة " + yb, "Capacity factor " + yb), pct(capFactor("EGY", yb), 1), "", "2-12 ÷ (2-7 × 8.76)"],
                  [t("عامل القدرة " + y1, "Capacity factor " + y1), pct(capFactor("EGY", y1), 1), "", "2-12 ÷ (2-7 × 8.76)"],
                  [t("نمو القدرة", "Capacity growth"), gCap === null ? "—" : sgn(gCap * 100, 1) + "%", t("سنوي", "per year"), yb + "→" + y1],
                  [t("نمو التوليد", "Generation growth"), gGen === null ? "—" : sgn(gGen * 100, 1) + "%", t("سنوي", "per year"), yb + "→" + y1],
                  [t("أعلى عامل", "Best factor"), pct(peak.f, 1), "", String(peak.y)]]) +
        tbl([t("السنة", "Year"), t("القدرة (جيجاوات)", "Capacity (GW)"), t("التوليد (TWh)", "Generation (TWh)"), t("عامل القدرة", "Capacity factor")], rows),
      f: "capacity factor(y) = generation(y) ÷ (capacity(y) × 8.76)\n" + y1 + ": " + fmt(val("gen", "EGY", y1), 1) + " ÷ (" + fmt(val("cap", "EGY", y1), 1) + " × 8.76) = " + pct(capFactor("EGY", y1), 1),
      as: t("الـ8.76 هي عدد ساعات السنة بالألف (8760 ساعة) مضروبة في تحويل الوحدات، وبتفترض إن القدرة كلها متاحة طول السنة. المحطات اللي بتشتغل وقت الذروة بس بتحسب هنا كأنها متاحة دايماً، فالعامل الحقيقي أعلى شوية.",
            "The 8.76 is the year's 8,760 hours with the unit conversion, assuming all capacity is available all year. Plants that run only at peak are counted here as always available, so the true factor is somewhat higher."),
      cn: t("عامل القدرة نزل من " + pct(capFactor("EGY", yb), 1) + " في " + yb + " إلى " + pct(capFactor("EGY", y1), 1) + " في " + y1 +
            ". القدرة كبرت " + (gCap === null ? "—" : sgn(gCap * 100, 1) + "% سنوياً") + " والتوليد كبر " + (gGen === null ? "—" : sgn(gGen * 100, 1) + "% سنوياً") +
            "، يعني القدرة سبقت الطلب. الفرق بين الاتنين هو " + (gCap !== null && gGen !== null ? sgn((gCap - gGen) * 100, 1) + " نقطة مئوية في السنة" : "—") + "، وده اللي بيفسّر نزول العامل.",
            "The capacity factor fell from " + pct(capFactor("EGY", yb), 1) + " in " + yb + " to " + pct(capFactor("EGY", y1), 1) + " in " + y1 +
            ". Capacity grew " + (gCap === null ? "—" : sgn(gCap * 100, 1) + "% a year") + " and generation grew " + (gGen === null ? "—" : sgn(gGen * 100, 1) + "% a year") +
            ", so capacity outran demand. The gap between the two is " + (gCap !== null && gGen !== null ? sgn((gCap - gGen) * 100, 1) + " points a year" : "—") + ", which is what drives the factor down.")
    };
  }});

ana({ sec: "intensity", inds: ["teprod", "tecons"],
  t: ["الاكتفاء الذاتي من الطاقة: مين بينتج أكتر مما بيستهلك", "Energy self-sufficiency: who produces more than they use"],
  s: ["إجمالي إنتاج الطاقة مقسوماً على إجمالي استهلاكها، لكل دولة في آخر سنة، والمسافة بين مصر وأقرب دولة فوق 100%.",
      "Total energy production divided by total energy consumption for every country in its latest year, and the distance between Egypt and the nearest country above 100%."],
  ex: { what: ["بيقسم إنتاج الطاقة الكلي على استهلاكها الكلي لكل دولة، ويطلّع نسبة، ويرتّب الدول، ويقارن مصر بأقرب دولة مكتفية.",
               "It divides total energy production by total energy consumption for each country, produces a ratio, ranks the countries, and compares Egypt with the nearest self-sufficient one."],
        ana: ["زي ما تقارن محصول أرضك بماكله بيتك في السنة: فوق 100% عندك فايض تبيعه، وتحته بتشتري الفرق.",
              "Like comparing your land's harvest with your household's consumption: above 100% you have a surplus to sell, below it you buy the difference."],
        where: ["EIA، سلسلتا <code>44-1</code> و<code>44-2</code>، مليون طن مكافئ، آخر سنة متاحة للاثنتين (2024 في هذا الملف).",
               "EIA series <code>44-1</code> and <code>44-2</code>, million tonnes of oil equivalent, latest year available for both (2024 in this file)."],
        why: ["النسبة دي هي الملخص الوحيد اللي بيقيس الاعتماد الكلي على الخارج بغض النظر عن نوع الوقود، لأنها بتجمع كل حاجة بوحدة واحدة.",
              "This ratio is the one summary that measures total dependence on the outside regardless of fuel type, because it adds everything in one unit."] },
  run: function () {
    var rows = [];
    CTC.forEach(function (c) {
      var L = latest("tecons", c);
      if (!L || !L.v) return;
      var p = val("teprod", c, L.y);
      if (p === null) return;
      rows.push({ c: c, y: L.y, r: p / L.v * 100, p: p, k: L.v });
    });
    if (rows.length < 4) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    rows.sort(function (a, b) { return b.r - a.r; });
    var over = rows.filter(function (r) { return r.r >= 100; });
    var eg = rows.filter(function (r) { return r.c === "EGY"; })[0];
    var nearest = null;
    over.forEach(function (r) { if (r.c !== "EGY" && (!nearest || r.r < nearest.r)) nearest = r; });
    return {
      html: figs([[t("مصر", "Egypt"), eg ? pct(eg.r, 1) : "—", "", eg ? "44-1 ÷ 44-2 · " + eg.y : ""],
                  [t("دول فوق 100%", "Countries above 100%"), String(over.length), t("من " + rows.length, "of " + rows.length), t("محسوب", "computed")],
                  [t("أعلى نسبة", "Highest"), pct(rows[0].r, 1) + " · " + cname(rows[0].c), "", String(rows[0].y)],
                  [t("أقل نسبة", "Lowest"), pct(rows[rows.length - 1].r, 1) + " · " + cname(rows[rows.length - 1].c), "", String(rows[rows.length - 1].y)],
                  [t("أقرب دولة مكتفية", "Nearest self-sufficient"), nearest ? pct(nearest.r, 1) + " · " + cname(nearest.c) : "—", "", nearest ? String(nearest.y) : ""]]) +
        tbl([t("الدولة", "Country"), t("السنة", "Year"), t("الإنتاج", "Production"), t("الاستهلاك", "Consumption"), t("النسبة", "Ratio")],
          rows.map(function (r) { return [cname(r.c), String(r.y), fmt(r.p, 1), fmt(r.k, 1), pct(r.r, 1)]; })),
      f: "ratio = production ÷ consumption × 100\n" + (eg ? "EGY: " + fmt(eg.p, 1) + " ÷ " + fmt(eg.k, 1) + " × 100 = " + pct(eg.r, 1) : ""),
      as: t("إجمالي إنتاج الطاقة بيشمل كل الوقود المحلي، والاستهلاك الكلي بيشمل كل ما استُهلك. الاتنين بوحدة واحدة، لكن الرقم مش بيقول أي وقود بيتصدّر وأي وقود بيتستورد.",
            "Total production covers all domestic fuel and total consumption covers everything used. Both are in one unit, but the figure does not say which fuel is exported and which is imported."),
      cn: t("مصر عند " + (eg ? pct(eg.r, 1) : "—") + " في " + (eg ? eg.y : "") + "، أي إنها بتنتج " + (eg ? (eg.r < 100 ? "أقل من استهلاكها بـ" + fmt(100 - eg.r, 1) + " نقطة" : "أكتر من استهلاكها") : "—") +
            ". " + over.length + " دول من " + rows.length + " فوق 100%، وأقرب واحدة لمصر هي " + (nearest ? cname(nearest.c) + " بـ" + pct(nearest.r, 1) : "—") +
            "، والفرق بينهم " + (eg && nearest ? fmt(nearest.r - eg.r, 1) + " نقطة مئوية" : "—") + ".",
            "Egypt sits at " + (eg ? pct(eg.r, 1) : "—") + " in " + (eg ? eg.y : "") + ", producing " + (eg ? (eg.r < 100 ? fmt(100 - eg.r, 1) + " points below its consumption" : "more than it consumes") : "—") +
            ". " + over.length + " of " + rows.length + " countries are above 100%, and the nearest to Egypt is " + (nearest ? cname(nearest.c) + " at " + pct(nearest.r, 1) : "—") +
            ", a gap of " + (eg && nearest ? fmt(nearest.r - eg.r, 1) + " percentage points" : "—") + ".")
    };
  }});

ana({ sec: "intensity", inds: ["eleccons", "tecons"],
  t: ["نصيب الكهرباء من الطاقة: كهربة الاستهلاك", "Electricity's share of energy: how electrified consumption is"],
  s: ["الكهرباء المستهلكة محوّلة لوحدة الطاقة، كنسبة من إجمالي استهلاك الطاقة، لمصر عبر السنين وللدول الاثنتي عشرة.",
      "Consumed electricity converted to energy units as a share of total energy consumption, for Egypt over time and for all twelve countries."],
  ex: { what: ["بيحوّل الكهرباء المستهلكة من تيراواط ساعة لوحدة الطاقة (1 مليون طن مكافئ = 11.63 تيراواط ساعة)، ويقسمها على إجمالي استهلاك الطاقة.",
               "It converts consumed electricity from terawatt-hours into energy units (1 MTOE = 11.63 TWh) and divides it by total energy consumption."],
        ana: ["زي ما تقيس نسبة كهرباء البيت من إجمالي طاقته: التكييف واللمبات كهرباء، والعربية والبوتاجاز وقود مباشر.",
              "Like measuring the electricity share of a household's energy: air conditioning and lights are electricity, the car and the gas cylinder are direct fuel."],
        where: ["EIA، سلسلتا <code>2-2</code> و<code>44-2</code>، والتحويل 1 مليون طن مكافئ = 11.63 تيراواط ساعة.",
               "EIA series <code>2-2</code> and <code>44-2</code>, with the conversion 1 MTOE = 11.63 TWh."],
        why: ["كل ما النسبة تطلع، كل ما سياسة الطاقة بتبقى سياسة كهرباء: الوقود بيتحول لمحطات، والقرار بيبقى في الشبكة مش في محطة بنزين.",
              "The higher the share, the more energy policy becomes electricity policy: fuel is converted at plants and the decision sits with the grid, not at a petrol station."] },
  run: function () {
    var L = latest("tecons", "EGY"), E = latest("eleccons", "EGY");
    if (!L || !E) return { html: note(t("لا توجد بيانات.", "No data.")) };
    function sh(c, y) {
      var k = val("tecons", c, y), e = val("eleccons", c, y);
      if (k === null || !k || e === null) return null;
      return (e / 11.63) / k * 100;
    }
    var ys = years("tecons", "EGY").filter(function (y) { return sh("EGY", y) !== null; });
    if (ys.length < 5) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var y0 = ys[0], y1 = ys[ys.length - 1];
    var rows = [], others = [];
    [y0, 1990, 2000, 2010, 2015, y1].forEach(function (y) {
      if (ys.indexOf(y) < 0) return;
      if (rows.some(function (r) { return r[0] === String(y); })) return;
      rows.push([String(y), fmt(val("eleccons", "EGY", y), 1), fmt(val("tecons", "EGY", y), 1), pct(sh("EGY", y), 1)]);
    });
    CTC.forEach(function (c) {
      if (c === "EGY") return;
      var Lc = latest("tecons", c);
      if (!Lc) return;
      var s = sh(c, Lc.y);
      if (s !== null) others.push({ c: c, y: Lc.y, s: s });
    });
    others.sort(function (a, b) { return b.s - a.s; });
    var med = median(others.map(function (o) { return o.s; }));
    return {
      html: figs([[t("مصر " + y0, "Egypt " + y0), pct(sh("EGY", y0), 1), "", "2-2 ÷ 44-2"],
                  [t("مصر " + y1, "Egypt " + y1), pct(sh("EGY", y1), 1), "", "2-2 ÷ 44-2"],
                  [t("التغير", "Change"), sgn(sh("EGY", y1) - sh("EGY", y0), 1), t("نقطة", "points"), t("محسوب", "computed")],
                  [t("وسيط الدول الأخرى", "Median of the others"), pct(med, 1), "", t("محسوب", "computed")],
                  [t("أعلى دولة", "Highest"), pct(others[0].s, 1) + " · " + cname(others[0].c), "", String(others[0].y)]]) +
        tbl([t("السنة", "Year"), t("الكهرباء (TWh)", "Electricity (TWh)"), t("الطاقة (MTOE)", "Energy (MTOE)"), t("النصيب", "Share")], rows) +
        cap(t("الكهرباء محوّلة بمعامل 11.63 تيراواط ساعة لكل مليون طن مكافئ، وده بيقلل من حجم الوقود اللي اتحرق عشان ينتجها، فالنسبة أقل من نصيب الكهرباء في الطاقة الأولية.",
              "Electricity is converted at 11.63 TWh per MTOE, which understates the fuel burned to produce it, so the share is below electricity's share of primary energy.")),
      f: "share(y) = (electricity in TWh ÷ 11.63) ÷ total energy in MTOE × 100\n" + y1 + ": (" + fmt(val("eleccons", "EGY", y1), 1) + " ÷ 11.63) ÷ " + fmt(val("tecons", "EGY", y1), 1) + " × 100 = " + pct(sh("EGY", y1), 1),
      as: t("التحويل 11.63 تيراواط ساعة لكل مليون طن مكافئ هو معامل مرجعي، والاستهلاك الكلي أولي وليس نهائي، فالنسبة تقديرية.",
            "The 11.63 TWh per MTOE factor is a reference conversion, and total consumption is primary rather than final, so the share is an estimate."),
      cn: t("نصيب الكهرباء من استهلاك الطاقة في مصر طلع من " + pct(sh("EGY", y0), 1) + " في " + y0 + " إلى " + pct(sh("EGY", y1), 1) + " في " + y1 +
            "، ووسيط الدول الأخرى " + pct(med, 1) + "، فأعلى من الوسيط بـ" + fmt(sh("EGY", y1) - med, 1) + " نقطة. معناه إن أي تغير في أسعار الوقود بيوصل للبيوت عبر فاتورة الكهرباء أسرع من غيرها.",
            "Electricity's share of Egypt's energy consumption rose from " + pct(sh("EGY", y0), 1) + " in " + y0 + " to " + pct(sh("EGY", y1), 1) + " in " + y1 +
            ", against a median of " + pct(med, 1) + " elsewhere, so " + fmt(sh("EGY", y1) - med, 1) + " points above it. That means a fuel-price change reaches households through the electricity bill faster than through anything else.")
    };
  }});

ana({ sec: "intensity", inds: ["genren", "genhydro", "gensolar", "genwind", "gen"],
  t: ["تركيا ومصر: مسارين مختلفين للمتجددة", "Türkiye and Egypt: two different renewable paths"],
  s: ["نصيب المتجددة من التوليد في ثلاث سنوات لكل بلد، وتفكيك المتجددة إلى مائية وشمسية ورياح.",
      "The renewable share of generation in three years for each country, and renewables split into hydro, solar and wind."],
  ex: { what: ["بيحسب نصيب المتجددة من إجمالي التوليد في 2000 و2010 وآخر سنة للبلدين، ويقسم المتجددة على مكوناتها عشان يبان مصدر النمو.",
               "It computes the renewable share of total generation in 2000, 2010 and the latest year for both countries, and splits renewables into their parts so the source of growth is visible."],
        ana: ["زي ما تقارن حد بيبني على أرض موجودة (مائية) بحد بيبني من الصفر (شمس ورياح): الأول سهل وبطيء النمو، والتاني بطيء في الأول وسريع بعدين.",
              "Like comparing someone building on land they already own (hydro) with someone building from scratch (solar and wind): the first is easy but grows slowly, the second starts slow and then accelerates."],
        where: ["EIA، سلاسل <code>29-12</code> و<code>33-12</code> و<code>116-12</code> و<code>37-12</code> و<code>2-12</code> للبلدين.",
               "EIA series <code>29-12</code>, <code>33-12</code>, <code>116-12</code>, <code>37-12</code> and <code>2-12</code> for both countries."],
        why: ["الفرق بين المسارين بيحدد تكلفة الاستمرار: النمو المائي محكوم بالمياه والجغرافيا، والنمو الشمسي محكوم بالسعر والتمويل.",
              "The difference between the two paths sets the cost of continuing: hydro growth is limited by water and geography, solar growth by price and finance."] },
  run: function () {
    var ys = years("gen", "TUR").filter(function (y) { return val("genren", "TUR", y) !== null; });
    if (ys.length < 5) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var y1 = ys[ys.length - 1];
    function sh(c, y) { return sharePct("genren", "gen", c, y); }
    var rows = [];
    [2000, 2010, 2015, 2020, y1].forEach(function (y) {
      if (ys.indexOf(y) < 0) return;
      rows.push([String(y), pct(sh("TUR", y), 1), pct(sh("EGY", y), 1), sgn(sh("TUR", y) - sh("EGY", y), 1) + " " + t("نقطة", "pts")]);
    });
    var split = [["genhydro", t("مائية", "Hydro")], ["gensolar", t("شمسية", "Solar")], ["genwind", t("رياح", "Wind")]].map(function (p) {
      return [p[1], fmt(val(p[0], "TUR", y1), 1), pct((val(p[0], "TUR", y1) || 0) / val("genren", "TUR", y1) * 100, 1),
              fmt(val(p[0], "EGY", y1), 1), pct((val(p[0], "EGY", y1) || 0) / val("genren", "EGY", y1) * 100, 1)];
    });
    var nonHydroT = (val("gensolar", "TUR", y1) || 0) + (val("genwind", "TUR", y1) || 0);
    var nonHydroE = (val("gensolar", "EGY", y1) || 0) + (val("genwind", "EGY", y1) || 0);
    return {
      html: figs([[t("تركيا " + y1, "Türkiye " + y1), pct(sh("TUR", y1), 1), "", "29-12 ÷ 2-12"],
                  [t("مصر " + y1, "Egypt " + y1), pct(sh("EGY", y1), 1), "", "29-12 ÷ 2-12"],
                  [t("الفارق", "Gap"), sgn(sh("TUR", y1) - sh("EGY", y1), 1), t("نقطة", "points"), String(y1)],
                  [t("شمس ورياح تركيا", "Türkiye solar+wind"), fmt(nonHydroT, 1), "TWh", String(y1)],
                  [t("شمس ورياح مصر", "Egypt solar+wind"), fmt(nonHydroE, 1), "TWh", String(y1)]]) +
        tbl([t("السنة", "Year"), t("تركيا", "Türkiye"), t("مصر", "Egypt"), t("الفارق", "Gap")], rows) +
        tbl([t("المكوّن", "Component"), t("تركيا TWh", "Türkiye TWh"), t("من المتجددة", "of renewables"), t("مصر TWh", "Egypt TWh"), t("من المتجددة", "of renewables")], split),
      f: "share(y) = renewable generation(y) ÷ total generation(y) × 100\n" +
        "Türkiye " + y1 + ": " + fmt(val("genren", "TUR", y1), 1) + " ÷ " + fmt(val("gen", "TUR", y1), 1) + " = " + pct(sh("TUR", y1), 1) + "\n" +
        "Egypt " + y1 + ": " + fmt(val("genren", "EGY", y1), 1) + " ÷ " + fmt(val("gen", "EGY", y1), 1) + " = " + pct(sh("EGY", y1), 1),
      as: t("«المتجددة» في هذا الملف بتشمل المائية، و«الشمسية والرياح» جزء منها. سنة 2000 مذكورة هنا لأن سلاسل الوقود بتفصيل تبدأ متأخر عند بعض الدول.",
            "“Renewables” in this file include hydro, with solar and wind as parts of it. The year 2000 is used here because the fuel-detail series start late in some countries."),
      cn: t("نصيب المتجددة في تركيا " + pct(sh("TUR", y1), 1) + " وفي مصر " + pct(sh("EGY", y1), 1) + " سنة " + y1 + "، والفارق " + sgn(sh("TUR", y1) - sh("EGY", y1), 1) + " نقطة. " +
            "المائية بتفسّر " + pct(val("genhydro", "TUR", y1) / val("genren", "TUR", y1) * 100, 1) + " من متجددة تركيا و" + pct(val("genhydro", "EGY", y1) / val("genren", "EGY", y1) * 100, 1) + " من متجددة مصر، " +
            "والشمس والرياح " + fmt(nonHydroT, 1) + " تيراواط ساعة مقابل " + fmt(nonHydroE, 1) + " — الفرق الحقيقي بين المسارين في الجزء اللي بيكبر.",
            "The renewable share is " + pct(sh("TUR", y1), 1) + " in Türkiye and " + pct(sh("EGY", y1), 1) + " in Egypt in " + y1 + ", a gap of " + sgn(sh("TUR", y1) - sh("EGY", y1), 1) + " points. " +
            "Hydro explains " + pct(val("genhydro", "TUR", y1) / val("genren", "TUR", y1) * 100, 1) + " of Türkiye's renewables and " + pct(val("genhydro", "EGY", y1) / val("genren", "EGY", y1) * 100, 1) + " of Egypt's, " +
            "while solar and wind are " + fmt(nonHydroT, 1) + " TWh against " + fmt(nonHydroE, 1) + " — the real difference between the two paths lies in the part that grows.")
    };
  }});

ana({ sec: "intensity", inds: ["gengas", "gen", "gasimp", "gascons"],
  t: ["شبكة على الغاز: هل معناها غاز مستورد؟", "A gas-fired grid: does it mean imported gas?"],
  s: ["نصيب الغاز من التوليد مقابل نسبة استيراد الغاز، لكل دولة، ومعامل الارتباط بينهم.",
      "The gas share of generation against the gas import ratio for every country, and the correlation between them."],
  ex: { what: ["بيحسب نصيب الغاز من التوليد ونسبة استيراد الغاز لكل دولة، ويحسب معامل ارتباط بيرسون بين المتغيرين، ويعرض الدول اللي عندها شبكة غاز وغاز محلي في نفس الوقت.",
               "It computes the gas share of generation and the gas import ratio for each country, calculates the Pearson correlation between them, and lists the countries that have both a gas-heavy grid and domestic gas."],
        ana: ["زي ما تسأل: البيت اللي بيطبخ بغاز، هل الغاز ده جاي من أنبوبة برّه ولا من شبكة محلية؟ استخدام الغاز نفسه مش بيقول حاجة عن مصدره.",
              "Like asking whether a household that cooks with gas gets it from a cylinder or a local mains: using gas says nothing about where it came from."],
        where: ["EIA، سلاسل <code>31-12</code> و<code>2-12</code> و<code>26-3</code> و<code>26-2</code>، آخر سنة متاحة لكل دولة.",
               "EIA series <code>31-12</code>, <code>2-12</code>, <code>26-3</code> and <code>26-2</code>, each country's latest year."],
        why: ["لو العلاقة ضعيفة، معناها إن قرار توليد الكهرباء بالغاز مستقل عن كون الغاز مستورد، وده بيفرق في تقييم مخاطر الأمن الطاقي.",
              "If the relationship is weak, the decision to generate with gas is independent of whether the gas is imported, which changes how energy-security risk is judged."] },
  run: function () {
    var pts = [], rows = [];
    CTC.forEach(function (c) {
      var L = latest("gen", c);
      if (!L || !L.v) return;
      var gs = sharePct("gengas", "gen", c, L.y);
      var gc = latest("gascons", c);
      if (gs === null || !gc || !gc.v) return;
      var is = sharePct("gasimp", "gascons", c, gc.y);
      if (is === null) is = 0;
      pts.push([gs, is]);
      rows.push({ c: c, y: L.y, gs: gs, is: is });
    });
    if (pts.length < 4) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var r = pearson(pts);
    rows.sort(function (a, b) { return b.gs - a.gs; });
    var gasHeavy = rows.filter(function (x) { return x.gs >= 40; });
    var gasHeavyImportFree = gasHeavy.filter(function (x) { return x.is < 5; });
    var eg = rows.filter(function (x) { return x.c === "EGY"; })[0];
    return {
      html: figs([[t("معامل الارتباط", "Correlation"), r === null ? "—" : fmt(r, 2), "", t("بيرسون", "Pearson")],
                  [t("دول شبكتها غاز ≥ 40%", "Grids ≥ 40% gas"), String(gasHeavy.length), t("من " + rows.length, "of " + rows.length), t("محسوب", "computed")],
                  [t("منهم بلا استيراد", "Of those, no imports"), String(gasHeavyImportFree.length), "", t("محسوب", "computed")],
                  [t("مصر: غاز في التوليد", "Egypt: gas in generation"), eg ? pct(eg.gs, 1) : "—", "", eg ? String(eg.y) : ""],
                  [t("مصر: استيراد الغاز", "Egypt: gas imports"), eg ? pct(eg.is, 1) : "—", t("من الاستهلاك", "of consumption"), eg ? String(eg.y) : ""]]) +
        tbl([t("الدولة", "Country"), t("السنة", "Year"), t("غاز في التوليد", "Gas in generation"), t("استيراد الغاز", "Gas imports")],
          rows.map(function (x) { return [cname(x.c), String(x.y), pct(x.gs, 1), pct(x.is, 1)]; })),
      f: "gas share = gas generation ÷ total generation × 100\nimport ratio = gas imports ÷ gas consumption × 100\n" +
        "r = " + (r === null ? "—" : fmt(r, 3)) + " over " + pts.length + " countries",
      as: t("الارتباط بين رقمين مش سببية، والعدد صغير (12 دولة) فمعامل واحد مش دليل قوي. الغاز في التوليد والاستيراد مش من نفس السنة دايماً.",
            "A correlation between two figures is not causation, and with twelve countries one coefficient is not strong evidence. Generation and import years are not always the same."),
      cn: t("معامل الارتباط " + (r === null ? "—" : fmt(r, 2)) + " بين نصيب الغاز من التوليد ونسبة استيراد الغاز، و" + gasHeavyImportFree.length + " دول من " + gasHeavy.length +
            " عندها شبكة غاز بأكثر من 40% وبلا استيراد تقريباً. يعني الاعتماد على الغاز في الكهرباء مش معناه بالضرورة اعتماد على الخارج، والقرارين منفصلين — ومصر واحدة من اللي جمعت الاتنين: " +
            (eg ? pct(eg.gs, 1) + " غاز في التوليد و" + pct(eg.is, 1) + " استيراد." : "—"),
            "The correlation is " + (r === null ? "—" : fmt(r, 2)) + " between the gas share of generation and the gas import ratio, and " + gasHeavyImportFree.length + " of " + gasHeavy.length +
            " gas-heavy grids import almost nothing. A gas-fired grid therefore does not imply dependence on imports, and the two decisions are separate — Egypt is one of the countries that combined them: " +
            (eg ? pct(eg.gs, 1) + " gas in generation and " + pct(eg.is, 1) + " imports." : "—"))
    };
  }});
