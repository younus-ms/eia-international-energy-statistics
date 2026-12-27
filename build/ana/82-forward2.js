/* ============================================================================
   Section 12 (continued) — Scenarios and reverse calculations (101–104)
   ========================================================================== */

ana({ sec: "forward", inds: ["gen", "cap", "eleccons"],
  t: ["كهرباء 2035: الطلب والقدرة المطلوبة", "Electricity in 2035: demand and the capacity it needs"],
  s: ["إسقاط التوليد بمعدل نموه، والقدرة اللازمة عند عامل قدرة 45%، ومقارنتها بالقدرة الحالية.",
      "Projecting generation at its growth rate, the capacity needed at a 45% capacity factor, and how that compares with today's capacity."],
  ex: { what: ["بيطبّق معدل نمو التوليد من 2010 لآخر سنة على التوليد لحد 2035، ويحوّل الرقم لقدرة مطلوبة بعامل قدرة 45%، ويقارنه بالقدرة المركّبة الحالية.",
               "It applies generation growth from 2010 to the latest year through 2035, converts the result into capacity needed at a 45% capacity factor, and compares it with today's installed capacity."],
        ana: ["زي ما تحسب كام عربية نقل محتاج لعدد رحلات معين في اليوم: مش عدد الرحلات، ده الرحلات مقسومة على عدد الرحلات اللي العربية الواحدة تعمله.",
              "Like working out how many trucks you need for a number of daily trips: not the trips, but the trips divided by what one truck can do."],
        where: ["EIA، سلاسل <code>2-12</code> و<code>2-7</code> و<code>2-2</code> لمصر. عامل 45% افتراض صريح، مش رقم منشور.",
               "EIA series <code>2-12</code>, <code>2-7</code> and <code>2-2</code> for Egypt. The 45% factor is a stated assumption, not a published figure."],
        why: ["الرقم ده هو اللي بيترجم الطلب لمحطات: بيقول هل القدرة الحالية تكفي لـ2035 ولا محتاجة إضافة، وبكام.",
              "This translates demand into plants: it says whether current capacity covers 2035 or needs additions, and how much."] },
  run: function () {
    var L = latest("gen", "EGY"), C = latest("cap", "EGY");
    if (!L || !C) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y1 = Math.min(L.y, C.y), y0 = 2010;
    var g = grow("gen", "EGY", y0, y1);
    if (g === null) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var gen2035 = prj(val("gen", "EGY", y1), g, 2035 - y1);
    var cf = 45;
    var capNeeded = gen2035 / (8.76 * cf / 100);
    var add = capNeeded - C.v;
    var cfNow = capFactor("EGY", y1);
    return {
      html: figs([[t("التوليد " + y1, "Generation " + y1), fmt(val("gen", "EGY", y1), 1), "TWh", t("مقاس", "measured") + " · " + y1],
                  [t("المعدل", "Growth"), sgn(g * 100, 2) + "%", t("سنوي", "per year"), y0 + "–" + y1],
                  [t("إسقاط التوليد 2035", "Generation 2035"), fmt(gen2035, 1), "TWh", t("إسقاط", "projection")],
                  [t("القدرة المطلوبة", "Capacity needed"), fmt(capNeeded, 1), "GW", t("عند 45%", "at 45%")],
                  [t("القدرة الحالية", "Capacity today"), fmt(C.v, 1), "GW", "2-7 · " + y1],
                  [t("الإضافة المطلوبة", "Addition needed"), fmt(add, 1), "GW", t("عكسي", "reverse")],
                  [t("عامل القدرة الحالي", "Current capacity factor"), cfNow === null ? "—" : pct(cfNow, 1), "", t("محسوب", "computed")]]) +
        note(t("التوليد مقاس في " + y1 + "، وكل ما بعده حساب. عامل 45% افتراض في المعادلة: لو العامل أعلى، القدرة المطلوبة أقل بنفس النسبة.",
               "Generation is measured in " + y1 + "; everything after it is arithmetic. The 45% factor is an assumption in the formula: a higher factor needs proportionally less capacity."), "proj"),
      f: "generation(2035) = " + fmt(val("gen", "EGY", y1), 1) + " × (1 + " + (g * 100).toFixed(2) + "%)^" + (2035 - y1) + " = " + fmt(gen2035, 1) + " TWh\n" +
        "capacity = generation ÷ (8.76 × capacity factor)\ncapacity = " + fmt(gen2035, 1) + " ÷ (8.76 × 0.45) = " + fmt(capNeeded, 1) + " GW\n" +
        "addition = " + fmt(capNeeded, 1) + " − " + fmt(C.v, 1) + " = " + fmt(add, 1) + " GW",
      as: t("الطلب بيكبر بنفس المعدل التاريخي، ومفيش افتراض عن كفاءة أو فاقد أو تغير في نمط الاستهلاك. القدرة المطلوبة إجمالية وليست نوعاً محدداً من المحطات.",
            "Demand grows at the historical rate, with no assumption about efficiency, losses or a change in consumption patterns. The capacity needed is a total, not a specific plant type."),
      cn: t("التوليد " + fmt(val("gen", "EGY", y1), 1) + " تيراواط ساعة في " + y1 + "، وبمعدل " + sgn(g * 100, 2) + "% سنوياً يبقى " + fmt(gen2035, 1) + " في 2035. " +
            "عند عامل قدرة 45%، ده محتاج " + fmt(capNeeded, 1) + " جيجاوات، أي إضافة " + fmt(add, 1) + " جيجاوات فوق " + fmt(C.v, 1) +
            ". الرقم عكسي وحسابي، ومش خطة.",
            "Generation is " + fmt(val("gen", "EGY", y1), 1) + " TWh in " + y1 + ", and at " + sgn(g * 100, 2) + "% a year it is " + fmt(gen2035, 1) + " in 2035. " +
            "At a 45% capacity factor that needs " + fmt(capNeeded, 1) + " GW, which is " + fmt(add, 1) + " GW above today's " + fmt(C.v, 1) +
            ". The figure is a reverse calculation, not a plan.")
    };
  }});

ana({ sec: "forward", inds: ["coalres", "coalprod"],
  t: ["فحم جنوب أفريقيا: سنة النفاد بمعدل الإنتاج الحالي", "South African coal: the exhaustion year at current output"],
  s: ["سنوات الاحتياطي بقسمة آخر احتياطي على آخر إنتاج، والسنة اللي الفحم فيها بيخلص، ومعدل الإنتاج اللي يمد الاحتياطي 100 سنة.",
      "Reserve years by dividing the latest reserves by the latest output, the year coal runs out, and the output rate that stretches reserves to 100 years."],
  ex: { what: ["بيقسم الاحتياطي المنشور على الإنتاج السنوي المنشور ويطلع عدد السنين، ويضيفهم لسنة الاحتياطي، وبعدين يعكس: إنتاج قد إيه يخلي الاحتياطي يكفي 100 سنة.",
               "It divides published reserves by published annual output to get a number of years, adds them to the reserve year, then inverts: what output makes the reserves last 100 years."],
        ana: ["زي ما تقيس كام شهر تكفي مدخراتك: الرقم صحيح لو المصروف ما اتغيرش، ومضلّل لو المصروف زاد.",
              "Like working out how many months your savings last: the number is right if spending stays the same, and misleading if it rises."],
        where: ["EIA، سلسلتا <code>7-6</code> (احتياطي) و<code>7-1</code> (إنتاج) لجنوب أفريقيا.",
               "EIA series <code>7-6</code> (reserves) and <code>7-1</code> (production) for South Africa."],
        why: ["الرقم ده بيتقال في نقاش التحول الطاقي كأنه موعد: لازم تعرف إنه حساس لمراجعة الاحتياطي وللإنتاج، ومش موعد حقيقي.",
              "This figure is quoted in energy-transition arguments as if it were a date: it is sensitive to reserve revisions and to output, and it is not a real deadline."] },
  run: function () {
    var R = latest("coalres", "ZAF"), P = latest("coalprod", "ZAF");
    if (!R || !P || !P.v) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var yrs = (R.v * 1000) / P.v;
    var endYear = Math.round(R.y + yrs);
    var prod100 = (R.v * 1000) / 100;
    var ratio100 = prod100 / P.v;
    return {
      html: figs([[t("الاحتياطي " + R.y, "Reserves " + R.y), fmt(R.v, 1), "MST", t("مقاس", "measured") + " · " + R.y],
                  [t("الإنتاج " + P.y, "Output " + P.y), fmt(P.v, 0), t("ألف طن", "kt"), t("مقاس", "measured") + " · " + P.y],
                  [t("سنوات الاحتياطي", "Reserve years"), fmt(yrs, 0), t("سنة", "years"), t("محسوب", "computed")],
                  [t("سنة النفاد", "Exhaustion year"), String(endYear), "", t("إسقاط", "projection")],
                  [t("إنتاج 100 سنة", "Output for 100 years"), fmt(prod100, 0), t("ألف طن", "kt"), t("عكسي", "reverse")],
                  [t("نسبة الإنتاج الحالي", "Share of current output"), pct(ratio100 * 100, 1), "", t("محسوب", "computed")]]) +
        note(t("الاحتياطي مقاس سنة " + R.y + "، والإنتاج سنة " + P.y + "، والباقي حساب. سنة النفاد مش موعد: مراجعة احتياطي واحدة بتحركها عشرات السنين.",
               "Reserves are measured in " + R.y + " and output in " + P.y + "; the rest is arithmetic. The exhaustion year is not a date: one reserve revision moves it by decades."), "proj"),
      f: "years = reserves (MST × 1000) ÷ output (thousand short tons)\nyears = " + fmt(R.v * 1000, 0) + " ÷ " + fmt(P.v, 0) + " = " + fmt(yrs, 1) + "\nexhaustion = " + R.y + " + " + fmt(yrs, 1) + " = " + endYear + "\n" +
        "reverse: output for 100 years = " + fmt(R.v * 1000, 0) + " ÷ 100 = " + fmt(prod100, 0) + " thousand short tons",
      as: t("الإنتاج ثابت عند رقم " + P.y + " طول المدة، ومفيش افتراض عن نمو الطلب أو إغلاق محطات أو تصدير. الاحتياطي نفسه بيتغير بمراجعات، مش باستخراج فقط.",
            "Output stays at its " + P.y + " level throughout, with no assumption about demand growth, plant closures or exports. Reserves themselves change through revisions, not only through extraction."),
      cn: t("احتياطي فحم جنوب أفريقيا يكفي " + fmt(yrs, 0) + " سنة بمعدل إنتاج " + P.y + "، أي النفاد حوالي " + endYear + ". " +
            "تمديده لـ100 سنة يحتاج إنتاج " + fmt(prod100, 0) + " ألف طن، أي " + pct(ratio100 * 100, 1) + " من الإنتاج الحالي. الأرقام حساب، والاحتياطي نفسه بيتحرك بمراجعات.",
            "South African coal reserves last " + fmt(yrs, 0) + " years at " + P.y + " output, which puts exhaustion around " + endYear + ". " +
            "Stretching that to 100 years needs output of " + fmt(prod100, 0) + " thousand short tons, which is " + pct(ratio100 * 100, 1) + " of today's. The figures are arithmetic, and the reserves themselves move with revisions.")
    };
  }});

ana({ sec: "forward", inds: ["gasprod"],
  t: ["إنتاج الغاز المصري: لو كمّل بنفس سرعة النزول", "Egypt's gas output: if it keeps falling at the same pace"],
  s: ["معدل نزول الإنتاج من سنة القمة لآخر سنة، والإسقاط لـ2030، والسنة اللي الإنتاج فيها يوصل لنص مستوى القمة.",
      "The production decline rate from the peak year to the latest, the 2030 projection, and the year output falls to half the peak."],
  ex: { what: ["بيلاقي سنة أعلى إنتاج، ويحسب معدل النزول منها لآخر سنة، ويطبّقه لـ2030، ويحسب السنين اللازمة للوصول لنص القمة.",
               "It finds the peak production year, computes the decline rate from it to the latest year, applies it through 2030, and works out the years needed to reach half the peak."],
        ana: ["زي ما تحسب نزول مستوى خزان بنفس السرعة: الرقم بيفضل مفيد لغاية ما يظهر حقل جديد أو يتغير المعدل.",
              "Like projecting a tank level falling at a steady rate: the figure stays useful until a new field appears or the rate changes."],
        where: ["EIA، سلسلة <code>26-1</code> لمصر، مليار متر مكعب.",
               "EIA series <code>26-1</code> for Egypt, billion cubic metres."],
        why: ["الرقم ده بيربط نزول الإنتاج بحجم الاستيراد: كل مليار نازل من الإنتاج بيتحول لواردات بنفس الكمية تقريباً لو الاستهلاك ثابت.",
              "The figure links falling output to import volume: every bcm lost in production becomes roughly a bcm of imports if consumption holds."] },
  run: function () {
    var L = latest("gasprod", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var peak = null;
    years("gasprod", "EGY").forEach(function (y) { var v = val("gasprod", "EGY", y); if (!peak || v > peak.v) peak = { y: y, v: v }; });
    if (peak.y >= L.y || !L.v) return { html: note(t("الإنتاج مش نازل من قمة سابقة.", "Production is not falling from an earlier peak.")) };
    var r = Math.pow(L.v / peak.v, 1 / (L.y - peak.y)) - 1;
    var g2030 = prj(L.v, r, 2030 - L.y);
    var half = yrsTo(L.v, peak.v / 2, r);
    return {
      html: figs([[t("القمة " + peak.y, "Peak " + peak.y), fmt(peak.v, 1), "BCM", t("مقاس", "measured")],
                  [t("الإنتاج " + L.y, "Output " + L.y), fmt(L.v, 1), "BCM", t("مقاس", "measured")],
                  [t("معدل النزول", "Decline rate"), sgn(r * 100, 1) + "%", t("سنوي", "per year"), t("محسوب", "computed")],
                  [t("إسقاط 2030", "2030 projection"), fmt(g2030, 1), "BCM", t("إسقاط", "projection")],
                  [t("سنوات لنص القمة", "Years to half the peak"), half === null ? "—" : fmt(half, 1), t("سنة", "years"), t("محسوب", "computed")],
                  [t("الفقد من القمة", "Loss from peak"), sgn(L.v - peak.v, 1), "BCM", String(L.y)]]) +
        note(t("القمة و" + L.y + " مقاسين، والباقي حساب. النزول المركّب بيفترض إن نفس النسبة تتكرر، وحقول جديدة أو ضغط تشغيل بيغيّرها.",
               "The peak and " + L.y + " are measured; the rest is arithmetic. The compound decline assumes the same rate repeats, which new fields or operating pressure would change."), "proj"),
      f: "rate = (V(" + L.y + ") ÷ V(" + peak.y + "))^(1/" + (L.y - peak.y) + ") − 1 = " + (r * 100).toFixed(2) + "%\n" +
        "V(2030) = " + fmt(L.v, 2) + " × (1 " + (r < 0 ? "− " + Math.abs(r * 100).toFixed(2) : "+ " + (r * 100).toFixed(2)) + "%)^" + (2030 - L.y) + " = " + fmt(g2030, 2) + " BCM",
      as: t("الفترة من القمة لآخر سنة قصيرة، والمعدل حساس لسنة واحدة شاذة. مفيش افتراض عن أسعار ولا عن استثمار في الحقول.",
            "The window from peak to latest is short, and the rate is sensitive to one unusual year. Nothing is assumed about prices or investment in the fields."),
      cn: t("إنتاج الغاز نزل من قمة " + fmt(peak.v, 1) + " مليار متر مكعب سنة " + peak.y + " إلى " + fmt(L.v, 1) + " في " + L.y + "، بمعدل " + sgn(r * 100, 1) + "% سنوياً. " +
            "بنفس المعدل، 2030 تساوي " + fmt(g2030, 1) + "، والإنتاج بيوصل لنص القمة بعد " + (half === null ? "—" : fmt(half, 1)) +
            " سنة. أي مليار نازل من الإنتاج بيتحول لواردات تقريباً لو الاستهلاك ثابت.",
            "Gas production fell from a peak of " + fmt(peak.v, 1) + " bcm in " + peak.y + " to " + fmt(L.v, 1) + " in " + L.y + ", a rate of " + sgn(r * 100, 1) + "% a year. " +
            "At that rate 2030 is " + fmt(g2030, 1) + ", and output reaches half the peak after " + (half === null ? "—" : fmt(half, 1)) +
            " years. Every bcm lost in production becomes roughly a bcm of imports if consumption holds.")
    };
  }});

ana({ sec: "forward", inds: ["oilprod", "oilcons", "gasimp", "gasexp", "tecons", "oilcons_mtoe", "gascons_mtoe"],
  t: ["اعتماد مصر على الطاقة المستوردة سنة 2030", "Egypt's imported-energy dependence in 2030"],
  s: ["فجوة النفط وفجوة الغاز بوحدة واحدة، كنسبة من استهلاك الطاقة، والمسار لـ2030، والمعدل المطلوب لتثبيت النسبة.",
      "The oil gap and the gas gap in one unit as a share of energy consumption, the path to 2030, and the rate needed to hold the share steady."],
  ex: { what: ["بيحوّل الفجوتين لطن مكافئ بمعامل مستخرج من البيانات، ويقسمهم على استهلاك الطاقة الكلي، ويطبّق اتجاه النسبة لحد 2030، وبعدين يعكس: إيه نمو الإنتاج المحلي اللي يثبّت النسبة.",
               "It converts both gaps to oil equivalent with a factor taken from the data, divides them by total energy consumption, applies the share's trend through 2030, then inverts: what domestic production growth holds the share steady."],
        ana: ["زي ما تحسب نسبة الواردات من إجمالي مصاريف البيت وتشوف بتروح فين: النسبة هي اللي بتحدد قد إيه البيت مربوط بالسوق برّه.",
              "Like working out the import share of a household's total spending and where it is heading: the share shows how far the household is tied to the outside market."],
        where: ["EIA: <code>53-1</code> و<code>5-2</code> للنفط، <code>26-3</code> و<code>26-4</code> للغاز، <code>5-2</code> و<code>26-2</code> بالطن المكافئ للمعاملات، و<code>44-2</code> للاستهلاك الكلي.",
               "EIA: <code>53-1</code> and <code>5-2</code> for oil, <code>26-3</code> and <code>26-4</code> for gas, <code>5-2</code> and <code>26-2</code> in oil equivalent for the factors, and <code>44-2</code> for total consumption."],
        why: ["الرقم ده بيجمع النفط والغاز في رقم واحد، وده اللي بيقيس الاعتماد الكلي مش نوع واحد من الوقود.",
              "This adds oil and gas into one figure, which is what measures total dependence rather than one fuel type."] },
  run: function () {
    var O = latest("oilcons", "EGY"), G = latest("gascons", "EGY"), T = latest("tecons", "EGY");
    if (!O || !G || !T) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var fo = ratio("oilcons_mtoe", "oilcons", "EGY", O.y), fg = ratio("gascons_mtoe", "gascons", "EGY", G.y);
    if (fo === null || fg === null) return { html: note(t("لا توجد بيانات للمعاملات.", "No factors available.")) };
    var y = T.y;
    function shareAt(yy) {
      var oil = val("oilcons", "EGY", yy) - val("oilprod", "EGY", yy);
      var gas = netOf("gasimp", "gasexp", "EGY", yy);
      var te = val("tecons", "EGY", yy);
      if (te === null || !te || gas === null) return null;
      return (oil * fo + gas * fg) / te * 100;
    }
    var s1 = shareAt(y), s0 = null, y0 = null;
    for (var yy = 2005; yy < y; yy++) {
      var sx = shareAt(yy);
      if (sx !== null && sx > 0) { s0 = sx; y0 = yy; break; }
    }
    if (s0 === null || s1 === null || s1 <= 0) return { html: note(t("النسبة مش موجبة في سنة أساس صالحة.", "The share is not positive in a usable base year.")) };
    var r = Math.pow(s1 / s0, 1 / (y - y0)) - 1;
    var s2030 = prj(s1, r, 2030 - y);
    var need = revRate(s1, s0, 2030 - y);
    return {
      html: figs([[t("النسبة " + y0, "Share " + y0), pct(s0, 1), "", t("مقاس", "measured")],
                  [t("النسبة " + y, "Share " + y), pct(s1, 1), "", t("مقاس", "measured")],
                  [t("معدل النسبة", "Share trend"), sgn(r * 100, 1) + "%", t("سنوي", "per year"), t("محسوب", "computed")],
                  [t("إسقاط 2030", "2030 projection"), pct(s2030, 1), "", t("إسقاط", "projection")],
                  [t("المطلوب للثبات", "Needed to hold"), need === null ? "—" : sgn(need * 100, 1) + "%", t("سنوي", "per year"), t("عكسي", "reverse")],
                  [t("فجوة النفط " + y, "Oil gap " + y), fmt((val("oilcons", "EGY", y) - val("oilprod", "EGY", y)) * fo, 1), "MTOE", t("محسوب", "computed")]]) +
        note(t("النسب مقاسة في " + y0 + " و" + y + "، والباقي حساب. سنة الأساس هي أول سنة موجبة للنسبة، لأن مصر كانت مصدّراً صافياً قبلها والنسبة السالبة مش صالحة لحساب معدل نمو. «المطلوب للثبات» هو التغير السنوي في النسبة اللي يجعل 2030 تساوي " + y0 + "، وده مش هدف سياسة.",
               "The shares are measured in " + y0 + " and " + y + "; the rest is arithmetic. The base year is the first year with a positive share, because Egypt was a net exporter before it and a negative share cannot carry a growth rate. “Needed to hold” is the annual change in the share that makes 2030 equal " + y0 + ", which is not a policy target."), "proj"),
      f: "share(y) = (oil gap(y) × factor_oil + net gas imports(y) × factor_gas) ÷ total energy(y) × 100\n" +
        "factor_oil = " + fmt(fo, 4) + ", factor_gas = " + fmt(fg, 4) + "\n" +
        "share(" + y + ") = " + pct(s1, 1) + "\ntrend = (" + s1.toFixed(2) + " ÷ " + s0.toFixed(2) + ")^(1/" + (y - y0) + ") − 1 = " + (r * 100).toFixed(2) + "%\n" +
        "share(2030) = " + pct(s2030, 1),
      as: t("المعاملات من سنة واحدة ومفترض ثباتها. الاستهلاك الكلي بينتهي 2024، فالسنة المستخدمة هي آخر سنة متاحة للطاقة الكلية مش 2025.",
            "The factors come from one year and are assumed stable. Total energy ends in 2024, so the year used is the latest for total energy rather than 2025."),
      cn: t("اعتماد مصر على الطاقة المستوردة (نفط + غاز بوحدة واحدة) " + pct(s1, 1) + " من استهلاك الطاقة في " + y + "، وكان " + pct(s0, 1) + " في " + y0 + ". " +
            "باستمرار الاتجاه، 2030 تساوي " + pct(s2030, 1) + "، وتثبيتها عند مستوى " + y0 + " يحتاج تحسناً " + (need === null ? "—" : sgn(need * 100, 1) + "% سنوياً") + " في النسبة. " +
            "الرقم بيقيس الاعتماد الكلي، مش نوع وقود واحد.",
            "Egypt's dependence on imported energy (oil plus gas in one unit) is " + pct(s1, 1) + " of energy consumption in " + y + ", against " + pct(s0, 1) + " in " + y0 + ". " +
            "On the same trend, 2030 is " + pct(s2030, 1) + ", and holding it at the " + y0 + " level needs an improvement of " + (need === null ? "—" : sgn(need * 100, 1) + "% a year") + " in the share. " +
            "The figure measures total dependence, not one fuel.")
    };
  }});
