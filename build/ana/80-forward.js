/* ============================================================================
   Section 12 — Scenarios and reverse calculations (97–104)
   Every figure here is arithmetic on published values: a base year, a rate,
   and a horizon. Each one prints its formula, marks the base as measured and
   the rest as projected, and runs the same formula backwards where a target
   is meaningful. Nothing here is an EIA projection.
   ========================================================================== */
sec("forward", "سيناريوهات وحسابات عكسية", "Scenarios and reverse calculations");

ana({ sec: "forward", inds: ["gasimp", "gascons"],
  t: ["الغاز المستورد: إمتى بيغطي نص الاستهلاك؟", "Imported gas: when does it cover half of consumption?"],
  s: ["نمو نسبة الاستيراد من الاستهلاك، وسنة عبورها 50% بنفس السرعة، والمعدل المطلوب لتثبيتها عند 25% لحد 2030.",
      "The growth of the import share of consumption, the year it passes 50% at the same pace, and the rate that holds it at 25% through 2030."],
  ex: { what: ["بيحسب معدل نمو نسبة الاستيراد من الاستهلاك بين أول سنة عدّت فيها 10% وآخر سنة، ويطبّقها لحد ما النسبة توصل 50%، وبعدين يعكس: إيه نمو النسبة اللي يخليها 25% سنة 2030.",
               "It computes the growth of the import share between the first year above 10% and the latest year, applies it until the share reaches 50%, then inverts: what share growth keeps it at 25% in 2030."],
        ana: ["زي ما تحسب إمتى حصة مصروف معين من مرتبك توصل للنص: الرقم بيفيد لغاية ما الحصة تتغير، ومش وعد.",
              "Like working out when one expense reaches half your salary: useful until the share changes, and not a promise."],
        where: ["EIA، سلسلتا <code>26-3</code> و<code>26-2</code> لمصر. النسبة مقاسة، والباقي حساب.",
               "EIA series <code>26-3</code> and <code>26-2</code> for Egypt. The share is measured; the rest is arithmetic."],
        why: ["نسبة الاستيراد هي اللي بتربط الكهرباء بسوق برّه، والرقم بيقول حجم التعرض قبل ما يحصل، مش بعده.",
              "The import share is what ties the grid to an outside market, and the figure states the exposure before it happens rather than after."] },
  run: function () {
    var L = latest("gascons", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y1 = L.y;
    var s1 = sharePct("gasimp", "gascons", "EGY", y1);
    var first = firstYear("gascons", "EGY", function (v, y) { var s = sharePct("gasimp", "gascons", "EGY", y); return s !== null && s >= 10; });
    if (!first || s1 === null || s1 <= 0) return { html: note(t("النسبة مش موجبة في آخر سنة.", "The share is not positive in the latest year.")) };
    var s0 = sharePct("gasimp", "gascons", "EGY", first.y);
    var r = Math.pow(s1 / s0, 1 / (y1 - first.y)) - 1;
    var yrs50 = yrsTo(s1, 50, r);
    var s2030 = prj(s1, r, 2030 - y1);
    var hold = revRate(s1, 25, 2030 - y1);
    return {
      html: figs([[t("النسبة " + first.y, "Share " + first.y), pct(s0, 1), "", t("مقاس", "measured") + " · " + first.y],
                  [t("النسبة " + y1, "Share " + y1), pct(s1, 1), "", t("مقاس", "measured") + " · " + y1],
                  [t("نمو النسبة", "Share growth"), sgn(r * 100, 1) + "%", t("سنوي", "per year"), t("محسوب", "computed")],
                  [t("سنة عبور 50%", "Year it passes 50%"), yrs50 === null ? "—" : String(Math.round(y1 + yrs50)), "", t("إسقاط", "projection")],
                  [t("النسبة 2030", "Share 2030"), pct(s2030, 1), "", t("إسقاط", "projection")],
                  [t("المطلوب لـ25%", "Needed for 25%"), hold === null ? "—" : sgn(hold * 100, 1) + "%", t("سنوي", "per year"), t("عكسي", "reverse")]]) +
        note(t("النسبة مقاسة في " + first.y + " و" + y1 + "، والباقي حساب من معدلها. المعدل محسوب على فترة فيها تحول كبير، فالإسقاط حساس جداً.",
               "The share is measured in " + first.y + " and " + y1 + "; the rest is arithmetic from its rate. The rate comes from a window containing a large shift, so the projection is very sensitive."), "proj"),
      f: "share(y) = imports(y) ÷ consumption(y) × 100\nrate = (share(" + y1 + ") ÷ share(" + first.y + "))^(1/" + (y1 - first.y) + ") − 1 = " + (r * 100).toFixed(1) + "%\n" +
        "share(2030) = " + fmt(s1, 1) + " × (1 + " + (r * 100).toFixed(1) + "%)^" + (2030 - y1) + " = " + fmt(s2030, 1) + "%\n" +
        "years to 50% = ln(50 ÷ " + fmt(s1, 1) + ") ÷ ln(1 + r) = " + (yrs50 === null ? "—" : yrs50.toFixed(1)),
      as: t("النسبة مش صافي اعتماد، والاستيراد ممكن يكون فيه إعادة تصدير. مفيش افتراض عن أسعار أو اكتشافات، والمعدل ثابت طول المدة.",
            "The share is not net dependence, and imports can include re-exports. Nothing is assumed about prices or discoveries, and the rate stays constant throughout."),
      cn: t("نسبة الاستيراد من الاستهلاك " + pct(s1, 1) + " في " + y1 + "، بتنمو " + sgn(r * 100, 1) + "% سنوياً من " + first.y + ". " +
            "بنفس المعدل، النسبة تعدّي 50% حوالي " + (yrs50 === null ? "—" : Math.round(y1 + yrs50)) + " وتوصل " + pct(s2030, 1) + " في 2030. " +
            "تثبيتها عند 25% لحد 2030 يحتاج نمواً " + (hold === null ? "—" : sgn(hold * 100, 1) + "% سنوياً") + " — أي خفض، مش إبطاء. الأرقام حساب صريح.",
            "The import share is " + pct(s1, 1) + " in " + y1 + ", growing " + sgn(r * 100, 1) + "% a year since " + first.y + ". " +
            "At that rate it passes 50% around " + (yrs50 === null ? "—" : Math.round(y1 + yrs50)) + " and reaches " + pct(s2030, 1) + " in 2030. " +
            "Holding it at 25% through 2030 needs a change of " + (hold === null ? "—" : sgn(hold * 100, 1) + "% a year") + ", which is a cut, not a slowdown. The figures are arithmetic.")
    };
  }});

ana({ sec: "forward", inds: ["oilprod", "oilcons"],
  t: ["فجوة النفط سنة 2035، والمعدل المطلوب لقفلها", "The oil gap in 2035, and the rate needed to close it"],
  s: ["إسقاط الفجوة بمعدل نموها، والسنة اللي الفجوة فيها بتتضاعف، والمعدل المطلوب في الإنتاج عشان الفجوة تقف عند رقمها الحالي.",
      "Projecting the gap at its own growth rate, the years it takes to double, and the production growth needed to hold the gap at today's level."],
  ex: { what: ["بيحسب معدل نمو الفجوة بين الإنتاج والاستهلاك، ويطبّقه لـ2035، وبعدين يعكس المعادلة: إيه نمو الإنتاج اللي يخلي الفجوة ثابتة عند رقمها الحالي.",
               "It computes the growth rate of the production-consumption gap, applies it to 2035, then inverts the formula: what production growth would hold the gap at today's level."],
        ana: ["زي ما تحسب إيه المرتب اللي تحتاجه عشان مصروفك مايزيدش: مش رقم واحد، ده الفرق بين دخلك ومصروفك.",
              "Like working out the income you need to stop spending rising: not one number, but the difference between income and spending."],
        where: ["EIA، سلسلتا <code>53-1</code> و<code>5-2</code> لمصر، ألف برميل يومياً.",
               "EIA series <code>53-1</code> and <code>5-2</code> for Egypt, thousand barrels a day."],
        why: ["الرقم ده بيحدد حجم الاستيراد اللي الموازنة لازم تتحمله، وبيقول هل استقرار الفجوة ممكن بنمو إنتاج معقول ولا لأ.",
              "The figure sets the import volume the budget must carry, and says whether holding the gap steady is possible with plausible production growth."] },
  run: function () {
    var L = latest("oilcons", "EGY"), P = latest("oilprod", "EGY");
    if (!L || !P) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y1 = Math.min(L.y, P.y), y0 = 2015;
    var g0 = val("oilcons", "EGY", y0) - val("oilprod", "EGY", y0);
    var g1 = val("oilcons", "EGY", y1) - val("oilprod", "EGY", y1);
    if (!g0 || !g1 || g0 <= 0 || g1 <= 0) return { html: note(t("الفجوة مش موجبة في السنتين.", "The gap is not positive in both years.")) };
    var r = Math.pow(g1 / g0, 1 / (y1 - y0)) - 1;
    var g2035 = prj(g1, r, 2035 - y1);
    var dbl = yrsTo(g1, g1 * 2, r);
    /* production growth that keeps the gap at g1 while consumption grows at its own rate */
    var cg = grow("oilcons", "EGY", y0, y1);
    var need = cg === null ? null : Math.pow((val("oilcons", "EGY", y1) * Math.pow(1 + cg, 2035 - y1) - g1) / val("oilprod", "EGY", y1), 1 / (2035 - y1)) - 1;
    return {
      html: figs([[t("الفجوة " + y0, "Gap " + y0), fmt(g0, 1), t("ألف ب/ي", "kb/d"), t("مقاس", "measured") + " · " + y0],
                  [t("الفجوة " + y1, "Gap " + y1), fmt(g1, 1), t("ألف ب/ي", "kb/d"), t("مقاس", "measured") + " · " + y1],
                  [t("معدل الفجوة", "Gap growth"), sgn(r * 100, 1) + "%", t("سنوي", "per year"), t("محسوب", "computed")],
                  [t("إسقاط 2035", "2035 projection"), fmt(g2035, 1), t("ألف ب/ي", "kb/d"), t("إسقاط", "projection")],
                  [t("نمو الإنتاج المطلوب", "Production growth needed"), need === null ? "—" : sgn(need * 100, 1) + "%", t("سنوي", "per year"), t("عكسي", "reverse")],
                  [t("سنوات للضعف", "Years to double"), dbl === null ? "—" : fmt(dbl, 1), t("سنة", "years"), t("محسوب", "computed")]]) +
        note(t("القياس من " + y0 + " و" + y1 + "، والباقي حساب. «نمو الإنتاج المطلوب» هو معدل يخلي الفجوة ثابتة عند " + fmt(g1, 1) + " ألف برميل يومياً لحد 2035، وده مش معناه إنه ممكن.",
               "Measurement comes from " + y0 + " and " + y1 + "; the rest is arithmetic. “Production growth needed” is the rate that holds the gap at " + fmt(g1, 1) + " kb/d through 2035, which does not mean it is achievable."), "proj"),
      f: "gap(y) = consumption(y) − production(y)\nrate = (gap(" + y1 + ") ÷ gap(" + y0 + "))^(1/" + (y1 - y0) + ") − 1 = " + (r * 100).toFixed(2) + "%\n" +
        "gap(2035) = " + fmt(g1, 1) + " × (1 + " + (r * 100).toFixed(2) + "%)^" + (2035 - y1) + " = " + fmt(g2035, 1) + "\n" +
        "reverse: production(2035) = consumption(2035) − gap(" + y1 + ")  →  growth = " + (need === null ? "—" : (need * 100).toFixed(2) + "% per year"),
      as: t("الاستهلاك بيكبر بمعدله التاريخي والإنتاج لازم يكبر بالسرعة اللي تحافظ على الفجوة. لو الاستهلاك نزل أو الإنتاج زاد أسرع، الرقم يقل.",
            "Consumption grows at its historical rate and production must grow fast enough to hold the gap. If consumption slows or production rises faster, the figure falls."),
      cn: t("الفجوة " + fmt(g1, 1) + " ألف برميل يومياً في " + y1 + "، بتنمو " + sgn(r * 100, 1) + "% سنوياً، وبنفس المعدل تبقى " + fmt(g2035, 1) + " في 2035 وتتضاعف كل " + (dbl === null ? "—" : fmt(dbl, 1)) +
            " سنة. للحفاظ عليها عند " + fmt(g1, 1) + " لازم الإنتاج يكبر " + (need === null ? "—" : sgn(need * 100, 1) + "% سنوياً") +
            "، وده رقم عكسي مش توصية.",
            "The gap is " + fmt(g1, 1) + " kb/d in " + y1 + ", growing " + sgn(r * 100, 1) + "% a year; at that rate it is " + fmt(g2035, 1) + " in 2035 and doubles every " + (dbl === null ? "—" : fmt(dbl, 1)) +
            " years. Holding it at " + fmt(g1, 1) + " needs production growth of " + (need === null ? "—" : sgn(need * 100, 1) + "% a year") +
            ", which is a reverse calculation, not a recommendation.")
    };
  }});

ana({ sec: "forward", inds: ["gensolar", "genwind", "gen"],
  t: ["الشمس والرياح: الحصة سنة 2035 والمعدل المطلوب لـ20%", "Solar and wind: the 2035 share, and the rate needed for 20%"],
  s: ["إسقاط حصة الشمس والرياح بمعدل نموها، والمعدل المطلوب في التوليد منها للوصول لحصة محددة.",
      "Projecting the solar and wind share at its own growth rate, and the generation growth needed to reach a stated share."],
  ex: { what: ["بيحسب معدل نمو توليد الشمس والرياح، ويطبّقه لحد 2035 مع نمو التوليد الكلي بمعدله، ويطلع الحصة، وبعدين يعكس: إيه نمو الشمس والرياح المطلوب لحصة 20% في 2035.",
               "It computes the growth of solar and wind generation, applies it to 2035 alongside total generation growing at its own rate, produces the share, then inverts it: what solar and wind growth reaches a 20% share in 2035."],
        ana: ["زي ما تحسب إمتى حصتك من مصروف البيت توصل لخُمس: بتقارن سرعتك بسرعة الزيادة الكلية، مش رقمك لوحدك.",
              "Like working out when your share of the household budget reaches a fifth: you compare your growth with the total's, not your number alone."],
        where: ["EIA، سلاسل <code>116-12</code> و<code>37-12</code> و<code>2-12</code> لمصر.",
               "EIA series <code>116-12</code>, <code>37-12</code> and <code>2-12</code> for Egypt."],
        why: ["الحصة هي الرقم اللي بتتحاسب عليه السياسة، والفرق بين نمو المصدر ونمو الطلب هو اللي بيحددها — والرقم العكسي بيقول حجم الجهد المطلوب.",
              "The share is what policy is judged on, and the difference between source growth and demand growth sets it; the reverse figure states the size of the effort needed."] },
  run: function () {
    var L = latest("gen", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y1 = L.y, y0 = 2015;
    function sw(y) { return (val("gensolar", "EGY", y) || 0) + (val("genwind", "EGY", y) || 0); }
    var a0 = sw(y0), a1 = sw(y1);
    if (!a0 || !a1) return { html: note(t("لا توجد بيانات كافية في " + y0 + ".", "Not enough data in " + y0 + ".")) };
    var r = Math.pow(a1 / a0, 1 / (y1 - y0)) - 1;
    var g = grow("gen", "EGY", y0, y1);
    if (g === null) return { html: note(t("لا توجد بيانات كافية للتوليد الكلي.", "Not enough data for total generation.")) };
    var a2035 = prj(a1, r, 2035 - y1), gen2035 = prj(val("gen", "EGY", y1), g, 2035 - y1);
    var sh2035 = a2035 / gen2035 * 100;
    var target = 20;
    var needA = gen2035 * target / 100;
    var need = revRate(a1, needA, 2035 - y1);
    return {
      html: figs([[t("شمس+رياح " + y1, "Solar+wind " + y1), fmt(a1, 1), "TWh", t("مقاس", "measured") + " · " + y1],
                  [t("الحصة " + y1, "Share " + y1), pct(a1 / val("gen", "EGY", y1) * 100, 1), "", t("مقاس", "measured")],
                  [t("نموها", "Its growth"), sgn(r * 100, 1) + "%", t("سنوي", "per year"), t("محسوب", "computed")],
                  [t("إسقاط الحصة 2035", "2035 share"), pct(sh2035, 1), "", t("إسقاط", "projection")],
                  [t("المطلوب لحصة 20%", "Needed for a 20% share"), need === null ? "—" : sgn(need * 100, 1) + "%", t("سنوي", "per year"), t("عكسي", "reverse")],
                  [t("الفارق عن معدلها", "Against its own rate"), need === null ? "—" : sgn((need - r) * 100, 1) + " " + t("نقطة", "pts"), "", t("محسوب", "computed")]]) +
        note(t("القياس " + y1 + "، والإسقاط حساب من معدل " + y0 + "–" + y1 + ". التوليد الكلي بيكبر " + sgn(g * 100, 1) + "% سنوياً في نفس الحساب، والرقم العكسي بيفترض إن الطلب بيكبر بنفس المعدل.",
               "Measurement is " + y1 + "; the projection is arithmetic from the " + y0 + "–" + y1 + " rate. Total generation grows " + sgn(g * 100, 1) + "% a year in the same calculation, and the reverse figure assumes demand keeps that rate."), "proj"),
      f: "sw(y) = solar(y) + wind(y)\nr_sw = (sw(" + y1 + ") ÷ sw(" + y0 + "))^(1/" + (y1 - y0) + ") − 1 = " + (r * 100).toFixed(1) + "%\n" +
        "sw(2035) = " + fmt(a1, 1) + " × (1 + " + (r * 100).toFixed(1) + "%)^" + (2035 - y1) + " = " + fmt(a2035, 1) + " TWh\n" +
        "generation(2035) = " + fmt(val("gen", "EGY", y1), 1) + " × (1 + " + (g * 100).toFixed(2) + "%)^" + (2035 - y1) + " = " + fmt(gen2035, 1) + " TWh\n" +
        "reverse for 20%: needed sw(2035) = " + fmt(needA, 1) + " TWh → growth " + (need === null ? "—" : (need * 100).toFixed(1) + "% per year"),
      as: t("معدل الشمس والرياح محسوب على فترة فيها قفزات إدارية (مشاريع دخلت مرة واحدة)، فالمعدل السنوي المركّب بيمثل متوسطاً مش مساراً ثابتاً.",
            "The solar and wind rate is computed over a period containing step additions (projects entering at once), so the compound rate is an average, not a steady path."),
      cn: t("حصة الشمس والرياح " + pct(a1 / val("gen", "EGY", y1) * 100, 1) + " في " + y1 + "، وبمعدل نموها (" + sgn(r * 100, 1) + "% سنوياً) تبقى " + pct(sh2035, 1) + " في 2035. " +
            "الوصول لـ20% محتاج نمو " + (need === null ? "—" : sgn(need * 100, 1) + "% سنوياً") + "، أي " + (need === null ? "—" : sgn((need - r) * 100, 1) + " نقطة فوق معدلها الحالي") +
            ". الأرقام حساب، والقرار في السياسة والسعر مش في المعادلة.",
            "The solar and wind share is " + pct(a1 / val("gen", "EGY", y1) * 100, 1) + " in " + y1 + ", and at its own growth (" + sgn(r * 100, 1) + "% a year) it becomes " + pct(sh2035, 1) + " in 2035. " +
            "Reaching 20% needs growth of " + (need === null ? "—" : sgn(need * 100, 1) + "% a year") + ", which is " + (need === null ? "—" : sgn((need - r) * 100, 1) + " points above its current rate") +
            ". The figures are arithmetic; the decision sits in policy and price, not in the equation.")
    };
  }});

ana({ sec: "forward", inds: ["co2", "tecons"],
  t: ["الانبعاثات سنة 2035: المسار الحالي والمعدل المطلوب لخفض 20%", "Emissions in 2035: the current path and the rate for a 20% cut"],
  s: ["إسقاط الانبعاثات بمعدل نموها التاريخي، والمعدل السنوي المطلوب لخفض 20% من مستوى آخر سنة بحلول 2035.",
      "Projecting emissions at their historical growth, and the annual rate needed to cut 20% from the latest level by 2035."],
  ex: { what: ["بيحسب معدل نمو الانبعاثات من 2000 لآخر سنة، ويطبّقه لـ2035، وبعدين يعكس: إيه المعدل السنوي اللي يوصل لخفض 20% من مستوى آخر سنة.",
               "It computes emissions growth from 2000 to the latest year, applies it to 2035, then inverts: what annual rate reaches a 20% cut from the latest level."],
        ana: ["زي ما تحسب إمتى وزنك يوصل لرقم معين بمعدل زيادة أو خفض ثابت: المعادلة واحدة، والاتجاه هو اللي بيفرق.",
              "Like working out when your weight reaches a target at a steady rate of gain or loss: the same formula, the direction is what differs."],
        where: ["EIA، سلسلة <code>4008-8</code> لمصر، مليون طن ثاني أكسيد كربون.",
               "EIA series <code>4008-8</code> for Egypt, million tonnes of CO2."],
        why: ["الفرق بين المسار الحالي والمعدل المطلوب هو حجم الجهد: لو الاتنين متباعدين، الخفض مش مسألة تحسين بسيط.",
              "The distance between the current path and the required rate is the size of the effort: far apart means a cut is not a simple improvement."] },
  run: function () {
    var L = latest("co2", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y1 = L.y, y0 = 2000;
    var g = grow("co2", "EGY", y0, y1);
    if (g === null) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var c2035 = prj(L.v, g, 2035 - y1);
    var targetV = L.v * 0.8;
    var need = revRate(L.v, targetV, 2035 - y1);
    return {
      html: figs([[t("الانبعاثات " + y1, "Emissions " + y1), fmt(L.v, 1), t("مليون طن", "Mt"), t("مقاس", "measured") + " · " + y1],
                  [t("المعدل التاريخي", "Historical rate"), sgn(g * 100, 2) + "%", t("سنوي", "per year"), y0 + "–" + y1],
                  [t("إسقاط 2035", "2035 projection"), fmt(c2035, 1), t("مليون طن", "Mt"), t("إسقاط", "projection")],
                  [t("هدف خفض 20%", "20% cut target"), fmt(targetV, 1), t("مليون طن", "Mt"), "0.8 × " + fmt(L.v, 1)],
                  [t("المعدل المطلوب", "Rate needed"), need === null ? "—" : sgn(need * 100, 2) + "%", t("سنوي", "per year"), t("عكسي", "reverse")],
                  [t("الفرق بين المسارين", "Distance"), fmt(c2035 - targetV, 1), t("مليون طن", "Mt"), t("محسوب", "computed")]]) +
        note(t("كل رقم بعد " + y1 + " حساب. المعدل المطلوب رياضي فقط، ومش بيقول إيه اللي ممكن politically ولا اقتصادياً.",
               "Every figure after " + y1 + " is arithmetic. The required rate is mathematical only, and does not say what is feasible politically or economically."), "proj"),
      f: "rate = (CO2(" + y1 + ") ÷ CO2(" + y0 + "))^(1/" + (y1 - y0) + ") − 1 = " + (g * 100).toFixed(2) + "%\n" +
        "CO2(2035) = " + fmt(L.v, 1) + " × (1 + " + (g * 100).toFixed(2) + "%)^" + (2035 - y1) + " = " + fmt(c2035, 1) + "\n" +
        "reverse: rate = (0.8 × " + fmt(L.v, 1) + " ÷ " + fmt(L.v, 1) + ")^(1/" + (2035 - y1) + ") − 1 = " + (need === null ? "—" : (need * 100).toFixed(2) + "%"),
      as: t("المعدل التاريخي مركّب ومتوسط، ومش معناه إن المسار ثابت. الخفض 20% نسبة من مستوى " + y1 + "، ومش من سنة أساس قديمة.",
            "The historical rate is a compound average and does not mean a steady path. The 20% cut is measured from the " + y1 + " level, not from an older base year."),
      cn: t("الانبعاثات " + fmt(L.v, 1) + " مليون طن في " + y1 + "، وبمعدل " + sgn(g * 100, 2) + "% سنوياً تبقى " + fmt(c2035, 1) + " في 2035. " +
            "خفض 20% يعني " + fmt(targetV, 1) + "، والوصول ليه يحتاج " + (need === null ? "—" : sgn(need * 100, 2) + "% سنوياً") +
            "، أي فرق " + fmt(c2035 - targetV, 1) + " مليون طن عن المسار الحالي. الأرقام حساب صريح، والتنفيذ مسألة سياسة.",
            "Emissions are " + fmt(L.v, 1) + " Mt in " + y1 + ", and at " + sgn(g * 100, 2) + "% a year they reach " + fmt(c2035, 1) + " in 2035. " +
            "A 20% cut means " + fmt(targetV, 1) + ", and reaching it needs " + (need === null ? "—" : sgn(need * 100, 2) + "% a year") +
            ", a gap of " + fmt(c2035 - targetV, 1) + " Mt from the current path. The figures are arithmetic; delivery is policy.")
    };
  }});
