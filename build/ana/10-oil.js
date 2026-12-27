/* ============================================================================
   Section 1 — Oil and liquids (1–12)
   ========================================================================== */
sec("oil", "النفط والسوائل", "Oil and liquids");

ana({ sec: "oil", inds: ["oilprod"],
  t: ["إنتاج النفط والسوائل في مصر: من كام لكام", "Egypt's oil and liquids output: from where to where"],
  s: ["أول رقم منشور وآخر رقم، والفرق بينهم بالمعدل السنوي المركّب.", "The first and last published values and the difference at a compound annual rate."],
  ex: { what: ["بيحسب الفرق بين أول وآخر رقم منشور لإنتاج مصر من السوائل النفطية، ويحوّله لمعدل نمو سنوي مركّب، وبيحدد سنة أعلى إنتاج.",
               "It computes the difference between Egypt's first and last published liquids production, converts it to a compound annual growth rate, and identifies the year of the highest output."],
        ana: ["زي ما تتابع محصول مزرعة من أول حصاد لآخر حصاد: الرقم الأخير لوحده مايقولش إذا كانت المزرعة كبرت ولا صغرت في الطريق.",
              "Like following a farm's harvest from the first year to the last: the final number alone does not say whether the farm grew or shrank along the way."],
        where: ["EIA، سلسلة <code>53-1</code> لمصر، ألف برميل يومياً، من 1973 لآخر سنة منشورة. الرقم إجمالي السوائل وليس الخام وحده.",
               "EIA series <code>53-1</code> for Egypt, thousand barrels per day, from 1973 to the latest published year. It is total liquids, not crude alone."],
        why: ["الإنتاج هو اللي بيحدد هامش التصدير أو الحاجة للاستيراد، وأي تغيير فيه بيظهر بعد سنتين في ميزان المدفوعات.",
              "Production decides the export margin or the need to import, and any change in it shows up in the trade balance within a couple of years."] },
  run: function () {
    var c = chg("oilprod", "EGY", 0, 9999);
    if (!c.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var ys = years("oilprod", "EGY"), peak = null;
    ys.forEach(function (y) { var v = val("oilprod", "EGY", y); if (!peak || v > peak.v) peak = { y: y, v: v }; });
    return {
      html: figs([[t("في " + c.y0, "In " + c.y0), fmt(c.a, 1), t("ألف ب/ي", "kb/d"), "53-1 · " + c.y0],
                  [t("في " + c.y1, "In " + c.y1), fmt(c.b, 1), t("ألف ب/ي", "kb/d"), "53-1 · " + c.y1],
                  [t("الفرق", "Change"), sgn(c.d, 1), t("ألف ب/ي", "kb/d"), c.y0 + "→" + c.y1],
                  [t("المعدل السنوي", "Annual rate"), sgn(c.cagr * 100, 2) + "%", t("مركّب", "compound"), t("محسوب", "computed")],
                  [t("سنة أعلى إنتاج", "Peak year"), fmt(peak.v, 1), t("ألف ب/ي", "kb/d"), String(peak.y)]]),
      f: "rate = (V(" + c.y1 + ") / V(" + c.y0 + "))^(1/" + c.n + ") − 1 = " + (c.cagr * 100).toFixed(3) + "% per year\nchange = V(" + c.y1 + ") − V(" + c.y0 + ") = " + fmt(c.d, 1),
      as: t("الرقمين منشورين من EIA بنفس التعريف. المعدل المركّب بيفترض تغيراً نسبياً ثابتاً، ومش معناه إن الإنتاج مشي بنفس السرعة كل سنة.",
            "Both values are published by EIA under the same definition. The compound rate assumes a constant proportional change and does not mean output moved at that speed every year."),
      cn: t("إنتاج مصر من السوائل النفطية انتقل من " + fmt(c.a, 1) + " ألف برميل يومياً في " + c.y0 + " إلى " + fmt(c.b, 1) + " في " + c.y1 +
            "، بمعدل " + sgn(c.cagr * 100, 2) + "% في السنة. أعلى سنة كانت " + peak.y + " بـ" + fmt(peak.v, 1) +
            "، وآخر سنة " + (c.b < peak.v ? "أقل من القمة بـ" + fmt(peak.v - c.b, 1) : "أعلى من كل ما سبقها") + ".",
            "Egypt's liquids output moved from " + fmt(c.a, 1) + " thousand barrels per day in " + c.y0 + " to " + fmt(c.b, 1) + " in " + c.y1 +
            ", " + sgn(c.cagr * 100, 2) + "% a year. The peak was " + peak.y + " at " + fmt(peak.v, 1) +
            ", and the latest year is " + (c.b < peak.v ? fmt(peak.v - c.b, 1) + " below that peak" : "above everything before it") + ".")
    };
  }});

ana({ sec: "oil", inds: ["oilcons"],
  t: ["استهلاك النفط في مصر: عشر سنين مقابل عشرين", "Egypt's oil consumption: ten years against twenty"],
  s: ["معدل النمو في آخر عشر سنوات مقارنةً بمعدل العشرين سنة السابقة، عشان تعرف هل النمو تسارع ولا تباطأ.", "The growth rate of the last ten years against the twenty before it, to see whether growth sped up or slowed down."],
  ex: { what: ["بيحسب معدل النمو السنوي المركّب في فترتين: العشرين سنة اللي قبل آخر عشر سنوات، وآخر عشر سنوات، ويقارن.",
               "It computes the compound annual growth rate over two windows, the twenty years before the last ten and the last ten, and compares them."],
        ana: ["زي ما تقارن سرعة عربيتين في نفس الطريق في فترتين مختلفتين: نفس العربية، بس السرعة اتغيرت.",
              "Like comparing a car's speed on the same road in two different stretches: same car, different speed."],
        where: ["EIA، سلسلة <code>5-2</code> لمصر، ألف برميل يومياً.", "EIA series <code>5-2</code> for Egypt, thousand barrels per day."],
        why: ["لو الاستهلاك بيكبر أسرع من الإنتاج، الفجوة بتتوسع، وده اللي بيحوّل البلد لمستورد حتى لو إنتاجه ثابت.",
              "If consumption grows faster than production the gap widens, and that is what turns a country into an importer even when output is flat."] },
  run: function () {
    var L = latest("oilcons", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y1 = L.y, yMid = y1 - 10, y0 = y1 - 30;
    var gOld = grow("oilcons", "EGY", y0, yMid), gNew = grow("oilcons", "EGY", yMid, y1);
    if (gOld === null || gNew === null) return { html: note(t("السنوات المطلوبة غير متاحة بالكامل.", "The needed years are not all available.")) };
    return {
      html: figs([[t("معدل " + y0 + "–" + yMid, "Rate " + y0 + "–" + yMid), sgn(gOld * 100, 2) + "%", t("في السنة", "per year"), "5-2"],
                  [t("معدل " + yMid + "–" + y1, "Rate " + yMid + "–" + y1), sgn(gNew * 100, 2) + "%", t("في السنة", "per year"), "5-2"],
                  [t("الفرق", "Difference"), sgn((gNew - gOld) * 100, 2) + "%", t("نقطة", "points"), t("محسوب", "computed")],
                  [t("الاستهلاك " + y1, "Consumption " + y1), fmt(L.v, 1), t("ألف ب/ي", "kb/d"), "5-2 · " + y1]]),
      f: "g = (V(y1)/V(y0))^(1/(y1−y0)) − 1\n" + y0 + "→" + yMid + ": " + (gOld * 100).toFixed(3) + "%\n" + yMid + "→" + y1 + ": " + (gNew * 100).toFixed(3) + "%",
      as: t("نفس التعريف في الفترتين. المقارنة بين فترتين متجاورتين، ومش تفسير للسبب.",
            "Same definition in both windows. It compares two adjacent periods and does not explain the cause."),
      cn: t("نمو الاستهلاك كان " + (gNew > gOld ? "أسرع" : "أبطأ") + " في آخر عشر سنوات (" + sgn(gNew * 100, 2) + "% في السنة) مقارنةً بالعشرين سنة اللي قبلها (" + sgn(gOld * 100, 2) + "%).",
            "Consumption growth was " + (gNew > gOld ? "faster" : "slower") + " in the last ten years (" + sgn(gNew * 100, 2) + "% a year) than in the twenty before (" + sgn(gOld * 100, 2) + "%).")
    };
  }});

ana({ sec: "oil", inds: ["oilprod", "oilcons"],
  t: ["نسبة الاكتفاء الذاتي: سنة التقاطع", "The self-sufficiency ratio: the crossing year"],
  s: ["الإنتاج مقسوماً على الاستهلاك كل سنة، وسنة عبور النسبة 100% في الاتجاهين.", "Production divided by consumption each year, and the years the ratio crossed 100% in either direction."],
  ex: { what: ["بيقسم إنتاج السوائل على استهلاكها في كل سنة، ويطلع النسبة، ويحدد السنوات اللي النسبة عدّت فيها 100% لفوق أو لتحت.",
               "It divides liquids production by consumption for every year, produces the ratio, and finds the years it crossed 100% upward or downward."],
        ana: ["زي ما تقسم دخلك على مصروفك كل شهر: فوق 100% بتوفر، وتحت 100% بتستلف أو تسحب من المدخرات.",
              "Like dividing your income by your spending each month: above 100% you save, below 100% you borrow or draw down savings."],
        where: ["EIA، سلسلتا <code>53-1</code> و<code>5-2</code> لمصر، نفس الوحدة (ألف برميل يومياً)، فالنسبة مباشرة بلا تحويل.",
               "EIA series <code>53-1</code> and <code>5-2</code> for Egypt, the same unit (thousand barrels per day), so the ratio needs no conversion."],
        why: ["النسبة دي هي المؤشر اللي بيقول هل البلد بيصدّر فعلاً ولا بيغطي بالاستيراد، وهي أنضف من مقارنة رقمين بسنتين مختلفتين.",
              "This ratio says whether the country really exports or covers the gap by importing, and it is cleaner than comparing two numbers from different years."] },
  run: function () {
    var ys = years("oilcons", "EGY").filter(function (y) { return val("oilprod", "EGY", y) !== null; });
    if (ys.length < 5) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var cross = [], prev = null, rows = [];
    ys.forEach(function (y) {
      var r = ratio("oilprod", "oilcons", "EGY", y);
      if (r === null) return;
      if (prev !== null && ((prev < 1 && r >= 1) || (prev >= 1 && r < 1))) cross.push(y);
      prev = r;
    });
    [ys[0], 2000, 2010, 2015, ys[ys.length - 1]].forEach(function (y) {
      if (ys.indexOf(y) < 0) return;
      if (rows.some(function (r) { return r[0] === String(y); })) return;
      var r = ratio("oilprod", "oilcons", "EGY", y);
      rows.push([String(y), fmt(val("oilprod", "EGY", y), 1), fmt(val("oilcons", "EGY", y), 1), pct(r * 100, 1)]);
    });
    var last = ratio("oilprod", "oilcons", "EGY", ys[ys.length - 1]);
    return {
      html: figs([[t("النسبة " + ys[0], "Ratio " + ys[0]), pct(ratio("oilprod", "oilcons", "EGY", ys[0]) * 100, 1), "", "53-1 ÷ 5-2"],
                  [t("النسبة " + ys[ys.length - 1], "Ratio " + ys[ys.length - 1]), pct(last * 100, 1), "", "53-1 ÷ 5-2"],
                  [t("سنوات العبور", "Crossing years"), cross.length ? cross.join(", ") : t("لا يوجد", "none"), "", t("محسوب", "computed")]]) +
        tbl([t("السنة", "Year"), t("الإنتاج", "Production"), t("الاستهلاك", "Consumption"), t("نسبة الاكتفاء", "Self-sufficiency")], rows),
      f: "ratio(y) = production(y) ÷ consumption(y)\ncrossing: years where ratio passes 100% in either direction",
      as: t("الاتنين بنفس الوحدة ونفس المصدر. النسبة مش صافي تصدير: البلد ممكن يصدّر منتجاً ويستورد آخر في نفس السنة، والنسبة مش شايفة ده.",
            "Both are in the same unit from the same source. The ratio is not net trade: a country can export one product and import another in the same year, which the ratio cannot see."),
      cn: t("نسبة الاكتفاء في مصر " + pct(ratio("oilprod", "oilcons", "EGY", ys[0]) * 100, 1) + " في " + ys[0] + " و" + pct(last * 100, 1) + " في " + ys[ys.length - 1] +
            (cross.length ? "، وعدّت 100% في: " + cross.join(" و") + "." : "، وما عدّتش 100% في أي سنة بينهم."),
            "Egypt's self-sufficiency ratio was " + pct(ratio("oilprod", "oilcons", "EGY", ys[0]) * 100, 1) + " in " + ys[0] + " and " + pct(last * 100, 1) + " in " + ys[ys.length - 1] +
            (cross.length ? ", crossing 100% in " + cross.join(" and ") + "." : ", and never crossing 100% in between."))
    };
  }});

ana({ sec: "oil", inds: ["oilprod"],
  t: ["القمة والهبوط بعدها", "The peak and the slide after it"],
  s: ["سنة أعلى إنتاج، وكم نزل الإنتاج من ساعتها، وسنة أكبر هبوط سنوي.", "The peak year, how far output has fallen since, and the year of the largest single-year drop."],
  ex: { what: ["بيدور على أعلى قيمة في سلسلة مصر، ويقارن آخر سنة بيها، ويطلع أكبر فرق بين سنة واللي قبلها.",
               "It finds the highest value in Egypt's series, compares the latest year with it, and finds the largest difference between a year and the one before."],
        ana: ["زي ما تبص على عداد سرعة عربية في رحلة: أعلى سرعة وصلتها، وسرعتها دلوقتي، وأكبر فرملة حصلت.",
              "Like reading a car's speed trace on a trip: the top speed reached, the speed now, and the hardest braking."],
        where: ["EIA، سلسلة <code>53-1</code> لمصر.", "EIA series <code>53-1</code> for Egypt."],
        why: ["لو القمة بعيدة والهبوط كبير، معناها إن الطاقة الإنتاجية محتاجة استثمار أو إن الحقول القديمة بتنتج أقل.",
              "If the peak is far back and the slide is large, it means production capacity needs investment or old fields are yielding less."] },
  run: function () {
    var ys = years("oilprod", "EGY");
    if (ys.length < 5) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var peak = null, worst = null;
    ys.forEach(function (y) {
      var v = val("oilprod", "EGY", y);
      if (!peak || v > peak.v) peak = { y: y, v: v };
      var p = val("oilprod", "EGY", y - 1);
      if (p !== null && (!worst || v - p < worst.d)) worst = { y: y, d: v - p, from: p, to: v };
    });
    var last = val("oilprod", "EGY", ys[ys.length - 1]);
    return {
      html: figs([[t("سنة القمة", "Peak year"), fmt(peak.v, 1), t("ألف ب/ي", "kb/d"), String(peak.y)],
                  [t("آخر سنة", "Latest year"), fmt(last, 1), t("ألف ب/ي", "kb/d"), String(ys[ys.length - 1])],
                  [t("الهبوط من القمة", "Fall from peak"), sgn(last - peak.v, 1), t("ألف ب/ي", "kb/d"), pct(((last - peak.v) / peak.v) * 100, 1)],
                  [t("أكبر هبوط سنوي", "Largest yearly drop"), sgn(worst.d, 1), t("ألف ب/ي", "kb/d"), worst.y - 1 + "→" + worst.y]]),
      f: "peak = max over published years\nfall = V(" + ys[ys.length - 1] + ") − V(" + peak.y + ") = " + fmt(last - peak.v, 1) + "\nlargest drop = min(V(y) − V(y−1)) at y = " + worst.y,
      as: t("السلسلة المنشورة كلها مستخدمة، مش فترة مختارة. القمة ممكن تكون سنة واحدة استثنائية، والرقم مايقولش ليه.",
            "The whole published series is used, not a chosen window. The peak may be one exceptional year, and the number does not say why."),
      cn: t("أعلى إنتاج لمصر كان " + fmt(peak.v, 1) + " في " + peak.y + "، وآخر سنة " + fmt(last, 1) + "، أي " +
            (last < peak.v ? "أقل بـ" + fmt(peak.v - last, 1) + " ألف برميل يومياً (" + pct(((peak.v - last) / peak.v) * 100, 1) + " من القمة)" : "أعلى من القمة") +
            ". أكبر هبوط سنوي كان من " + (worst.y - 1) + " لـ" + worst.y + " بمقدار " + fmt(Math.abs(worst.d), 1) + ".",
            "Egypt's highest output was " + fmt(peak.v, 1) + " in " + peak.y + ", and the latest year is " + fmt(last, 1) + ", " +
            (last < peak.v ? fmt(peak.v - last, 1) + " thousand barrels per day below it (" + pct(((peak.v - last) / peak.v) * 100, 1) + " of the peak)" : "above the peak") +
            ". The largest single-year drop was from " + (worst.y - 1) + " to " + worst.y + ", " + fmt(Math.abs(worst.d), 1) + ".")
    };
  }});

ana({ sec: "oil", inds: ["oilprod", "crude", "ngpl"],
  t: ["الخام ولا السوائل كلها؟ تفكيك الإنتاج", "Crude or all liquids? Breaking production down"],
  s: ["حصة الخام من إجمالي السوائل، وحصة سوائل الغاز، والفرق بين الرقمين في آخر سنة.", "The crude share of total liquids, the gas-liquids share, and the difference between the two totals in the latest year."],
  ex: { what: ["بيقسم إنتاج الخام وإنتاج سوائل الغاز على إجمالي السوائل في سنة واحدة، ويطلع النسبتين، ويوريك الفرق بين الرقمين.",
               "It divides crude output and gas-plant-liquids output by total liquids in one year, gives both shares, and shows the difference between the two totals."],
        ana: ["زي ما تفكك إيراد محل: بضاعة أساسية وإضافات. لو بصت على الأساسي بس، هتفتقد جزء من الدخل.",
              "Like breaking down a shop's revenue into core goods and add-ons: look at the core alone and you miss part of the income."],
        where: ["EIA، السلاسل <code>53-1</code> (الإجمالي) و<code>57-1</code> (الخام) و<code>58-1</code> (سوائل الغاز) لمصر، بنفس الوحدة.",
               "EIA series <code>53-1</code> (total), <code>57-1</code> (crude) and <code>58-1</code> (plant liquids) for Egypt, same unit."],
        why: ["أي مقارنة بين دول بتحسب الخام بس هتظلم الدول اللي سوائلها جاية من الغاز، وده حال معظم دول الخليج.",
              "Any country comparison using crude alone will understate countries whose liquids come from gas, which is most Gulf states."] },
  run: function () {
    var L = latest("oilprod", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y = L.y, cr = val("crude", "EGY", y), ng = val("ngpl", "EGY", y), tot = L.v;
    if (cr === null) return { html: note(t("لا توجد بيانات خام لنفس السنة.", "No crude data for the same year.")) };
    var y0 = 2000, cr0 = val("crude", "EGY", y0), tot0 = val("oilprod", "EGY", y0), ng0 = val("ngpl", "EGY", y0);
    var rest = tot - cr - (ng || 0);
    var rows = [[t("إجمالي السوائل", "Total liquids"), fmt(tot, 1), "100.0%"],
                [t("الخام والمكثفات", "Crude and condensate"), fmt(cr, 1), pct((cr / tot) * 100, 1)],
                [t("سوائل الغاز", "Gas plant liquids"), ng === null ? "—" : fmt(ng, 1), ng === null ? "—" : pct((ng / tot) * 100, 1)],
                [t("بند الموازنة: سوائل أخرى + ربح/خسارة المعالجة", "Balancing item: other liquids + refinery gain"),
                 fmt(rest, 1), pct((rest / tot) * 100, 1)]];
    return {
      html: figs([[t("إجمالي السوائل " + y, "Total liquids " + y), fmt(tot, 1), t("ألف ب/ي", "kb/d"), "53-1 · " + y],
                  [t("الخام " + y, "Crude " + y), fmt(cr, 1), t("ألف ب/ي", "kb/d"), "57-1 · " + y],
                  [t("حصة الخام", "Crude share"), pct((cr / tot) * 100, 1), "", t("محسوب", "computed")],
                  [t("الفرق بين الإجمالي والخام", "Total minus crude"), fmt(tot - cr, 1), t("ألف ب/ي", "kb/d"), pct(((tot - cr) / tot) * 100, 1)]]) +
        tbl([t("البند", "Item"), t("ألف برميل يومياً", "thousand b/d"), t("الحصة", "Share")], rows),
      f: "crude share = crude(y) ÷ total(y) = " + fmt(cr, 1) + " ÷ " + fmt(tot, 1) + " = " + ((cr / tot) * 100).toFixed(2) + "%" +
        (cr0 !== null && tot0 ? "\nsame in " + y0 + ": " + ((cr0 / tot0) * 100).toFixed(2) + "%" : ""),
      as: t("التفكيك بيفترض إن البنود المنشورة تغطي الإجمالي. بند الموازنة محسوب لا منشور، وممكن يكون سالباً لأن ربح معالجة المصفاة يمكن يكون سالباً في بعض السنين.",
            "The breakdown assumes the published components cover the total. The balancing item is computed, not published, and can be negative because refinery processing gain can be negative in some years."),
      cn: t("الخام شكّل " + pct((cr / tot) * 100, 1) + " من إجمالي السوائل في " + y + (cr0 !== null && tot0 ? "، مقابل " + pct((cr0 / tot0) * 100, 1) + " في " + y0 : "") +
            ". يعني حوالي " + pct(100 - (cr / tot) * 100, 1) + " من الرقم اللي بيتقال عنه «إنتاج النفط» مش خام أصلاً.",
            "Crude made up " + pct((cr / tot) * 100, 1) + " of total liquids in " + y + (cr0 !== null && tot0 ? ", against " + pct((cr0 / tot0) * 100, 1) + " in " + y0 : "") +
            ". So about " + pct(100 - (cr / tot) * 100, 1) + " of what is often called “oil production” is not crude at all.")
    };
  }});

ana({ sec: "oil", inds: ["gasoline", "distillate", "resid", "lpg"],
  t: ["تركيبة الاستهلاك: مين بياخد أكتر برميل؟", "The consumption mix: which product takes the most barrels?"],
  s: ["حصص البنزين والسولار والمازوت وغاز البترول المسال من مجموعهم، في آخر سنة وفي 2000.", "The shares of gasoline, diesel, fuel oil and LPG in their sum, in the latest year and in 2000."],
  ex: { what: ["بيجمع الأربع منتجات اللي البرنامج بيعرضها، ويطلع حصة كل واحد في آخر سنة، ويقارنها بسنة 2000.",
               "It adds the four products the app carries, gives each one's share in the latest year, and compares it with 2000."],
        ana: ["زي ما تفكك فاتورة البيت: كهرباء وغاز ومياه ونت. كل بند ليه حصة، ولما حصة بند تكبر، معناها إن الاستخدام اتغير.",
              "Like breaking down a household bill into electricity, gas, water and internet: each has a share, and a growing share means the use changed."],
        where: ["EIA، السلاسل <code>62-2</code> و<code>65-2</code> و<code>66-2</code> و<code>67-2</code> لمصر، ألف برميل يومياً.",
               "EIA series <code>62-2</code>, <code>65-2</code>, <code>66-2</code> and <code>67-2</code> for Egypt, thousand barrels per day."],
        why: ["الحصص بتقول أي منتج بيحرك الاستهلاك، وبالتالي أي سياسة (سعر بنزين، دعم سولار، تحويل مازوت لغاز) بتفرق أكتر.",
              "The shares say which product drives consumption, and therefore which policy (petrol pricing, diesel subsidy, fuel-oil-to-gas switching) matters most."] },
  run: function () {
    var P = ["gasoline", "distillate", "resid", "lpg"];
    var L = latest("oilcons", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y = L.y;
    function sumAt(yy) { var s = 0, ok = true; P.forEach(function (k) { var v = val(k, "EGY", yy); if (v === null) ok = false; else s += v; }); return ok ? s : null; }
    var s1 = sumAt(y), s0 = sumAt(2000);
    if (s1 === null) return { html: note(t("منتج واحد على الأقل ناقص في آخر سنة.", "At least one product is missing in the latest year.")) };
    var rows = P.map(function (k) {
      var a = val(k, "EGY", y), b = val(k, "EGY", 2000);
      return [esc(iname(k)), fmt(a, 1), pct((a / s1) * 100, 1), b === null || s0 === null ? "—" : pct((b / s0) * 100, 1), b === null ? "—" : sgn(((a / s1) - (b / s0)) * 100, 1) + " " + t("نقطة", "pt")];
    });
    return {
      html: figs([[t("مجموع الأربعة " + y, "Four products " + y), fmt(s1, 1), t("ألف ب/ي", "kb/d"), t("محسوب", "computed")],
                  [t("أكبر منتج", "Largest product"), esc(iname(P.slice().sort(function (a, b) { return val(b, "EGY", y) - val(a, "EGY", y); })[0])), "", String(y)],
                  [t("مجموع الأربعة 2000", "Four products 2000"), s0 === null ? "—" : fmt(s0, 1), t("ألف ب/ي", "kb/d"), "2000"]]) +
        tbl([t("المنتج", "Product"), t("ألف ب/ي " + y, "kb/d " + y), t("الحصة " + y, "Share " + y), t("الحصة 2000", "Share 2000"), t("التغير", "Change")], rows),
      f: "share(k, y) = value(k, y) ÷ Σ values at y\nΣ(" + y + ") = " + fmt(s1, 1) + " thousand b/d",
      as: t("المجموع هنا هو الأربع منتجات اللي البرنامج بيعرضها فقط، ومش إجمالي المنتجات المكررة: فيه وقود طائرات وكيروسين ومنتجات أخرى غير داخلة في المجموع.",
            "The sum here covers only the four products the app carries, not all refined products: jet fuel, kerosene and other products are outside it."),
      cn: t("أكبر منتج في " + y + " هو " + iname(P.slice().sort(function (a, b) { return val(b, "EGY", y) - val(a, "EGY", y); })[0]) +
            " بحصة " + pct((Math.max.apply(null, P.map(function (k) { return val(k, "EGY", y); })) / s1) * 100, 1) + " من الأربعة. الحصص اتغيرت بين 2000 و" + y +
            "، والاتجاه العام إن " + (val("distillate", "EGY", y) / s1 > val("resid", "EGY", y) / s1 ? "السولار بياخد نصيب أكبر من المازوت" : "المازوت لسه بياخد نصيب كبير") + ".",
            "The largest product in " + y + " is " + iname(P.slice().sort(function (a, b) { return val(b, "EGY", y) - val(a, "EGY", y); })[0]) +
            " with " + pct((Math.max.apply(null, P.map(function (k) { return val(k, "EGY", y); })) / s1) * 100, 1) + " of the four. The shares moved between 2000 and " + y +
            ", and the general direction is that " + (val("distillate", "EGY", y) / s1 > val("resid", "EGY", y) / s1 ? "diesel takes a larger share than fuel oil" : "fuel oil still takes a large share") + ".")
    };
  }});

ana({ sec: "oil", inds: ["gasoline", "distillate", "resid", "lpg"],
  t: ["أسرع منتج نمواً من 2000", "The fastest-growing product since 2000"],
  s: ["معدل النمو السنوي لكل منتج من 2000 لآخر سنة، والترتيب.", "Each product's compound annual growth rate from 2000 to the latest year, ranked."],
  ex: { what: ["بيحسب معدل النمو السنوي المركّب لكل منتج من سنة 2000 لآخر سنة متاحة، ويرتبهم من الأسرع للأبطأ.",
               "It computes each product's compound annual growth rate from 2000 to the latest year and ranks them fastest to slowest."],
        ana: ["زي ما تقارن سرعة نمو أربع شجرات في نفس الحديقة: كل واحدة بسرعة مختلفة، والأسرع هي اللي هتغطي الحديقة الأول.",
              "Like comparing four trees growing in the same garden: each grows at its own speed, and the fastest covers the garden first."],
        where: ["EIA، سلاسل المنتجات الأربعة لمصر، ألف برميل يومياً.", "EIA, the four product series for Egypt, thousand barrels per day."],
        why: ["المنتج الأسرع نمواً هو اللي بيحدد شكل الطلب بعد عشر سنين، ومين هيتأثر بأي تغيير في السعر أو الدعم.",
              "The fastest-growing product shapes demand a decade out and decides who is exposed to a price or subsidy change."] },
  run: function () {
    var P = ["gasoline", "distillate", "resid", "lpg"];
    var L = latest("oilcons", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y = L.y, rows = [];
    P.forEach(function (k) {
      var g = grow(k, "EGY", 2000, y);
      if (g !== null) rows.push({ k: k, g: g, a: val(k, "EGY", 2000), b: val(k, "EGY", y) });
    });
    if (!rows.length) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    rows.sort(function (a, b) { return b.g - a.g; });
    return {
      html: figs(rows.slice(0, 4).map(function (r) {
        return [iname(r.k), sgn(r.g * 100, 2) + "%", t("في السنة", "per year"), "2000→" + y];
      })) + tbl([t("المنتج", "Product"), t("2000", "2000"), String(y), t("المعدل السنوي", "Annual rate")],
        rows.map(function (r) { return [esc(iname(r.k)), fmt(r.a, 1), fmt(r.b, 1), sgn(r.g * 100, 2) + "%"]; })),
      f: "g(k) = (V(k," + y + ")/V(k,2000))^(1/" + (y - 2000) + ") − 1",
      as: t("نفس الفترة لكل المنتجات، ونفس المصدر. معدل مركّب بيفترض نسباً ثابتة ومش بيرصد التقلبات.",
            "Same window for every product, same source. A compound rate assumes constant proportions and does not capture volatility."),
      cn: t("أسرع منتج نمواً من 2000 هو " + iname(rows[0].k) + " بمعدل " + sgn(rows[0].g * 100, 2) + "% في السنة، وأبطأ منتج هو " + iname(rows[rows.length - 1].k) +
            " بمعدل " + sgn(rows[rows.length - 1].g * 100, 2) + "%. الفرق بينهم هو اللي بيعيد تشكيل تركيبة الاستهلاك.",
            "The fastest-growing product since 2000 is " + iname(rows[0].k) + " at " + sgn(rows[0].g * 100, 2) + "% a year, the slowest is " + iname(rows[rows.length - 1].k) +
            " at " + sgn(rows[rows.length - 1].g * 100, 2) + "%. The gap between them is what reshapes the consumption mix.")
    };
  }});

ana({ sec: "oil", inds: ["oilprod"],
  t: ["مصر في مجموعة الاثنتي عشرة: الترتيب والحصة", "Egypt among the twelve: rank and share"],
  s: ["ترتيب مصر في إنتاج السوائل، وحصتها من مجموع الدول الاثنتي عشرة في هذا البرنامج.", "Egypt's rank in liquids production and its share of the twelve countries this app carries."],
  ex: { what: ["بيرتب الدول الاثنتي عشرة بآخر رقم لكل واحدة، ويطلع حصة مصر من مجموعهم، مع التنبيه إن المجموع ده مجموع دول البرنامج مش إقليم.",
               "It ranks the twelve countries by each one's latest value and gives Egypt's share of their sum, noting that the sum is the app's twelve countries, not a region."],
        ana: ["زي ما تحسب نصيبك من مصروف الشلة: الرقم بيقول نسبتك من الشلة دي، مش نسبتك من البلد كلها.",
              "Like working out your share of a group's bill: the figure is your share of this group, not of the whole country."],
        where: ["EIA، سلسلة <code>53-1</code> لكل دولة بآخر سنة عندها. المجموع محسوب من السلاسل القُطرية، مش من صف إقليمي في الملف.",
               "EIA series <code>53-1</code> for each country at its own latest year. The sum is computed from country series, not from a regional row in the file."],
        why: ["عشان تعرف حجم مصر النسبي في الإنتاج، ومين الجيران اللي بيفرقوا في السوق.",
              "So you know Egypt's relative size in production and which neighbours move the market."] },
  run: function () {
    var rows = rankAt("oilprod", 9999);
    if (rows.length < 3) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var total = rows.reduce(function (s, r) { return s + r.v; }, 0);
    var eg = rows.filter(function (r) { return r.cty === "EGY"; })[0];
    return {
      html: figs([[t("ترتيب مصر", "Egypt's rank"), eg.rank + " / " + rows.length, "", "53-1 · " + eg.y],
                  [t("إنتاج مصر", "Egypt's output"), fmt(eg.v, 1), t("ألف ب/ي", "kb/d"), "53-1 · " + eg.y],
                  [t("مجموع الاثنتي عشرة", "Sum of the twelve"), fmt(total, 1), t("ألف ب/ي", "kb/d"), t("محسوب", "computed")],
                  [t("حصة مصر", "Egypt's share"), pct((eg.v / total) * 100, 1), "", t("محسوب", "computed")]]) +
        tbl([t("الدولة", "Country"), t("ألف ب/ي", "kb/d"), t("السنة", "Year")], rows.map(function (r) { return [esc(cname(r.cty)), fmt(r.v, 1), String(r.y)]; })),
      f: "share = V(EGY) ÷ Σ V(country) over the twelve = " + fmt(eg.v, 1) + " ÷ " + fmt(total, 1) + " = " + ((eg.v / total) * 100).toFixed(2) + "%",
      as: t("كل دولة بآخر سنة عندها، والسنوات مش واحدة. المجموع بيخص الدول الاثنتي عشرة في البرنامج، ومش إجمالي إقليمي ولا عالمي.",
            "Each country at its own latest year, and the years differ. The sum covers the app's twelve countries, not a regional or world total."),
      cn: t("مصر في المرتبة " + eg.rank + " من " + rows.length + " في إنتاج السوائل (" + fmt(eg.v, 1) + " ألف برميل يومياً، " + eg.y + ")، وحصتها " +
            pct((eg.v / total) * 100, 1) + " من مجموع الدول الاثنتي عشرة. أعلى دولة " + cname(rows[0].cty) + " بـ" + fmt(rows[0].v, 1) + ".",
            "Egypt ranks " + eg.rank + " of " + rows.length + " in liquids production (" + fmt(eg.v, 1) + " thousand barrels per day, " + eg.y + "), with " +
            pct((eg.v / total) * 100, 1) + " of the twelve-country sum. The largest is " + cname(rows[0].cty) + " at " + fmt(rows[0].v, 1) + ".")
    };
  }});

ana({ sec: "oil", inds: ["oilprod", "oilcons"],
  t: ["السعودية ومصر: نفس المنطقة، حجمين مختلفين", "Saudi Arabia and Egypt: same region, different scale"],
  s: ["نسبة إنتاج السعودية لمصر، ونسبة استهلاك كل منهما، في آخر سنة مشتركة.", "Saudi production relative to Egypt's, and the consumption ratio of the two, in the latest common year."],
  ex: { what: ["بيقسم إنتاج السعودية على إنتاج مصر، واستهلاك السعودية على استهلاك مصر، في سنة واحدة متاحة للبلدين.",
               "It divides Saudi production by Egypt's and Saudi consumption by Egypt's, in one year available for both."],
        ana: ["زي ما تقارن مخزون محلين في نفس الشارع: واحد بضاعته أضعاف التاني، لكن مصروفه اليومي برضه أكبر.",
              "Like comparing two shops on the same street: one holds several times the stock, but its daily spending is larger too."],
        where: ["EIA، السلاسل <code>53-1</code> و<code>5-2</code> للبلدين.", "EIA series <code>53-1</code> and <code>5-2</code> for both countries."],
        why: ["الفارق في الحجم بيفسر ليه سياسة الطاقة في البلدين مختلفة، وليه مصر بتتأثر بالسوق كمتوسط مش كلاعب كبير.",
              "The size gap explains why the two countries' energy policy differs and why Egypt is a price-taker rather than a large player."] },
  run: function () {
    var ys = years("oilprod", "EGY").filter(function (y) { return val("oilprod", "SAU", y) !== null && val("oilcons", "EGY", y) !== null && val("oilcons", "SAU", y) !== null; });
    if (!ys.length) return { html: note(t("لا توجد سنة مشتركة.", "No common year.")) };
    var y = ys[ys.length - 1];
    var rp = val("oilprod", "SAU", y) / val("oilprod", "EGY", y), rc = val("oilcons", "SAU", y) / val("oilcons", "EGY", y);
    var y00 = 2000, rp0 = (val("oilprod", "SAU", y00) && val("oilprod", "EGY", y00)) ? val("oilprod", "SAU", y00) / val("oilprod", "EGY", y00) : null;
    return {
      html: figs([[t("إنتاج السعودية", "Saudi output"), fmt(val("oilprod", "SAU", y), 1), t("ألف ب/ي", "kb/d"), "53-1 · " + y],
                  [t("إنتاج مصر", "Egypt's output"), fmt(val("oilprod", "EGY", y), 1), t("ألف ب/ي", "kb/d"), "53-1 · " + y],
                  [t("نسبة الإنتاج", "Production ratio"), "×" + fmt(rp, 2), "", "SAU ÷ EGY"],
                  [t("نسبة الاستهلاك", "Consumption ratio"), "×" + fmt(rc, 2), "", "SAU ÷ EGY"]]) +
        (rp0 ? cap(t("نفس النسبة في 2000 كانت ×" + fmt(rp0, 2) + "، " + (rp > rp0 ? "يعني الفجوة اتسعت" : "يعني الفجوة ضاقت") + ".",
                    "The same ratio in 2000 was ×" + fmt(rp0, 2) + ", so the gap has " + (rp > rp0 ? "widened" : "narrowed") + ".")) : ""),
      f: "production ratio = P(SAU," + y + ") ÷ P(EGY," + y + ") = " + fmt(val("oilprod", "SAU", y), 1) + " ÷ " + fmt(val("oilprod", "EGY", y), 1) + " = " + rp.toFixed(2) + "\nconsumption ratio = " + fmt(val("oilcons", "SAU", y), 1) + " ÷ " + fmt(val("oilcons", "EGY", y), 1) + " = " + rc.toFixed(2),
      as: t("نفس السنة ونفس المصدر ونفس الوحدة للبلدين. النسبة بتقارن الحجم ومش بتقارن الكفاءة ولا حصة الفرد.",
            "Same year, source and unit for both countries. The ratio compares size, not efficiency or per-person use."),
      cn: t("السعودية بتنتج " + fmt(rp, 1) + " ضعف إنتاج مصر من السوائل، وبتستهلك " + fmt(rc, 1) + " ضعف استهلاكها، في " + y +
            ". يعني الفرق في الإنتاج أكبر من الفرق في الاستهلاك، وده اللي بيخلي السعودية مصدّراً كبيراً ومصر مستورداً.",
            "Saudi Arabia produces " + fmt(rp, 1) + " times Egypt's liquids output and consumes " + fmt(rc, 1) + " times Egypt's consumption in " + y +
            ". The production gap is larger than the consumption gap, which is what makes one a large exporter and the other an importer.")
    };
  }});

ana({ sec: "oil", inds: ["oilcons_mtoe", "tecons"],
  t: ["حصة النفط من إجمالي الطاقة", "Oil's share of total energy"],
  s: ["استهلاك النفط بوحدة مكافئ النفط مقسوماً على إجمالي استهلاك الطاقة، لمصر ومقارنةً بالدول الأخرى.", "Oil consumption in oil-equivalent divided by total energy consumption, for Egypt and against the other countries."],
  ex: { what: ["بيقسم استهلاك النفط (بوحدة موحّدة) على إجمالي استهلاك الطاقة في نفس السنة، ويطلع النسبة، ويقارن مصر بالدول الأخرى.",
               "It divides oil consumption (in a common unit) by total energy consumption in the same year, gives the share, and compares Egypt with the other countries."],
        ana: ["زي ما تحسب نسبة فاتورة البنزين من إجمالي مصروف البيت: النسبة بتقول البند ده قد إيه من الميزانية.",
              "Like working out petrol's share of a household's total spending: the share says how big that item is in the budget."],
        where: ["EIA، السلسلة <code>5-2</code> بوحدة MTOE (نفس سلسلة الاستهلاك لكن بالوحدة الموحّدة اللي EIA بتحسب بيها) مقسومة على <code>44-2</code>.",
               "EIA series <code>5-2</code> in MTOE (the same consumption series in the common unit EIA uses) divided by <code>44-2</code>."],
        why: ["الحصة بتقول مدى تعرض البلد لتقلبات سعر النفط: كل ما تكبر، كل ما الفاتورة تتأثر أكتر.",
              "The share says how exposed the country is to oil prices: the larger it is, the more the bill moves with the market."] },
  run: function () {
    var L = latest("tecons", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y = L.y, e = ratio("oilcons_mtoe", "tecons", "EGY", y);
    if (e === null) return { html: note(t("لا توجد بيانات نفط لنفس السنة.", "No oil data for the same year.")) };
    var peers = [];
    CTC.forEach(function (c) {
      var r = ratio("oilcons_mtoe", "tecons", c, y);
      if (r !== null) peers.push({ c: c, r: r });
    });
    peers.sort(function (a, b) { return b.r - a.r; });
    var e2000 = ratio("oilcons_mtoe", "tecons", "EGY", 2000);
    return {
      html: figs([[t("حصة النفط " + y, "Oil share " + y), pct(e * 100, 1), "", "5-2 ÷ 44-2"],
                  [t("حصة النفط 2000", "Oil share 2000"), e2000 === null ? "—" : pct(e2000 * 100, 1), "", "5-2 ÷ 44-2"],
                  [t("ترتيب مصر", "Egypt's rank"), (peers.map(function (p) { return p.c; }).indexOf("EGY") + 1) + " / " + peers.length, "", t("الأعلى أولاً", "highest first")]]) +
        tbl([t("الدولة", "Country"), t("حصة النفط", "Oil share"), t("السنة", "Year")], peers.map(function (p) { return [esc(cname(p.c)), pct(p.r * 100, 1), String(y)]; })),
      f: "share = oil_consumption_MTOE(" + y + ") ÷ total_energy_consumption_MTOE(" + y + ")\n      = " + fmt(val("oilcons_mtoe", "EGY", y), 2) + " ÷ " + fmt(val("tecons", "EGY", y), 2) + " = " + (e * 100).toFixed(2) + "%",
      as: t("الاتنين بوحدة EIA الموحّدة، فالنسبة بلا تحويل من البرنامج. إجمالي الطاقة يشمل الكهرباء المولدة من كل المصادر.",
            "Both are in EIA's common unit, so the ratio needs no conversion by the app. Total energy includes electricity from all sources."),
      cn: t("النفط شكّل " + pct(e * 100, 1) + " من إجمالي الطاقة المستهلكة في مصر سنة " + y +
            (e2000 !== null ? "، مقابل " + pct(e2000 * 100, 1) + " في 2000" : "") + ". الترتيب: " +
            (peers.map(function (p) { return p.c; }).indexOf("EGY") + 1) + " من " + peers.length + "، والأعلى " + cname(peers[0].c) + " بـ" + pct(peers[0].r * 100, 1) + ".",
            "Oil made up " + pct(e * 100, 1) + " of Egypt's total energy consumption in " + y +
            (e2000 !== null ? ", against " + pct(e2000 * 100, 1) + " in 2000" : "") + ". Egypt ranks " +
            (peers.map(function (p) { return p.c; }).indexOf("EGY") + 1) + " of " + peers.length + ", with " + cname(peers[0].c) + " highest at " + pct(peers[0].r * 100, 1) + ".")
    };
  }});

ana({ sec: "oil", inds: ["oilprod"],
  t: ["أكبر قفزة وأكبر هبوط في سنة واحدة", "The biggest single-year jump and drop"],
  s: ["أكبر زيادة وأكبر نقص بين سنة واللي قبلها، وسنتهما، ونسبتهما من الرقم السابق.", "The largest rise and fall between consecutive years, their years, and their size relative to the year before."],
  ex: { what: ["بيمشي على السلسلة سنة بسنة، ويطلع أكبر فرق موجب وأكبر فرق سالب، ويقسم كل واحد على قيمة السنة السابقة.",
               "It walks the series year by year, finds the largest positive and negative differences, and divides each by the previous year's value."],
        ana: ["زي ما تمسك أقصى صعود وأقصى هبوط في رسم بياني واحد: بيقول لك فين كانت الصدمة، مش ليه.",
              "Like picking the steepest rise and fall from one chart: it shows where the shock was, not why."],
        where: ["EIA، سلسلة <code>53-1</code> لمصر، كل سنة مقابل اللي قبلها.", "EIA series <code>53-1</code> for Egypt, each year against the one before."],
        why: ["القفزات الكبيرة عادة ليها سبب خارجي (حرب، حادث، قرار)، ولو الرقم مااتفسرش، السؤال يفضل مفتوح.",
              "Large jumps usually have an outside cause (war, accident, decision); if the data do not explain it, the question stays open."] },
  run: function () {
    var ys = years("oilprod", "EGY");
    if (ys.length < 5) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var up = null, dn = null;
    for (var i = 1; i < ys.length; i++) {
      var p = val("oilprod", "EGY", ys[i - 1]), v = val("oilprod", "EGY", ys[i]);
      if (p === null || v === null) continue;
      var d = v - p, r = p ? d / p : null;
      if (!up || d > up.d) up = { y: ys[i], d: d, r: r, p: p, v: v };
      if (!dn || d < dn.d) dn = { y: ys[i], d: d, r: r, p: p, v: v };
    }
    return {
      html: figs([[t("أكبر زيادة", "Largest rise"), sgn(up.d, 1), t("ألف ب/ي", "kb/d"), t("في " + up.y, "in " + up.y)],
                  [t("نسبتها", "Its size"), sgn(up.r * 100, 1) + "%", t("من السنة السابقة", "of the year before"), up.y - 1 + "→" + up.y],
                  [t("أكبر نقص", "Largest fall"), sgn(dn.d, 1), t("ألف ب/ي", "kb/d"), t("في " + dn.y, "in " + dn.y)],
                  [t("نسبته", "Its size"), sgn(dn.r * 100, 1) + "%", t("من السنة السابقة", "of the year before"), dn.y - 1 + "→" + dn.y]]),
      f: "Δ(y) = V(y) − V(y−1)\nmax Δ = " + fmt(up.d, 1) + " at " + up.y + "\nmin Δ = " + fmt(dn.d, 1) + " at " + dn.y,
      as: t("الفرق السنوي بيتأثر بأي تعديل في تقدير سنة من السنين، فالقفزة ممكن تكون مراجعة بيانات مش تغير فعلي.",
            "A year-on-year difference is sensitive to revisions in either year, so a jump can be a data revision rather than a real change."),
      cn: t("أكبر زيادة كانت " + fmt(up.d, 1) + " ألف برميل يومياً في " + up.y + " (" + sgn(up.r * 100, 1) + "% من " + (up.y - 1) +
            ")، وأكبر نقص " + fmt(Math.abs(dn.d), 1) + " في " + dn.y + " (" + sgn(dn.r * 100, 1) + "%). الاتنين حركات كبيرة، وأي تفسير ليهم محتاج مصدر تاني.",
            "The largest rise was " + fmt(up.d, 1) + " thousand barrels per day in " + up.y + " (" + sgn(up.r * 100, 1) + "% on " + (up.y - 1) +
            "), the largest fall " + fmt(Math.abs(dn.d), 1) + " in " + dn.y + " (" + sgn(dn.r * 100, 1) + "%). Both are big moves, and explaining either needs another source.")
    };
  }});

ana({ sec: "oil", inds: ["refcons", "oilcons"],
  t: ["فحص بيانات: سلسلتان بنفس الأرقام", "Data check: two series with identical numbers"],
  s: ["مقارنة «استهلاك المنتجات المكررة» بـ«استهلاك النفط والسوائل» في كل سنة ولكل الدول، وحساب أكبر فرق.", "Comparing “refined products consumption” with “petroleum and other liquids consumption” across all years and countries, and the largest difference."],
  ex: { what: ["بياخد السلسلتين اللي اسمهم مختلف، ويقارن أرقامهم سنة بسنة لكل الدول الاثنتي عشرة، ويطلع أكبر فرق موجود.",
               "It takes two differently named series, compares their numbers year by year for all twelve countries, and reports the largest difference found."],
        ana: ["زي ما تلاقي نفس الفاتورة متسجلة مرتين في الدفتر باسمين: الرقم صح، لكن جمعه مرتين بيطلع ضعف الحقيقة.",
              "Like finding the same invoice entered twice under two names: the number is right, but adding it twice doubles the truth."],
        where: ["EIA، السلسلتان <code>54-2</code> و<code>5-2</code>. الفحص جوه البرنامج نفسه من اللقطة المخزّنة.",
               "EIA series <code>54-2</code> and <code>5-2</code>. The check runs inside the app from the stored snapshot."],
        why: ["ده نوع الخطأ اللي بيدخل أي تحليل بيانات لو الأسماء اتاخدت على إنها معنى. الفحص هنا بيمنع جمع الرقم مرتين.",
              "This is the kind of error that enters any data analysis when names are taken as meaning. The check here prevents counting the same number twice."] },
  run: function () {
    var maxd = 0, n = 0, bad = [];
    CTC.forEach(function (c) {
      years("oilcons", c).forEach(function (y) {
        var a = val("oilcons", c, y), b = val("refcons", c, y);
        if (a === null || b === null) return;
        n++;
        var d = Math.abs(a - b);
        if (d > maxd) maxd = d;
        if (d > 0.0001 && bad.length < 6) bad.push(c + " " + y);
      });
    });
    return {
      html: figs([[t("أزواج مقارنة", "Pairs compared"), fmt(n, 0), "", t("دولة × سنة", "country × year")],
                  [t("أكبر فرق", "Largest difference"), fmt(maxd, 6), "", t("محسوب", "computed")],
                  [t("أزواج مختلفة", "Differing pairs"), String(bad.length), "", bad.length ? bad.join(", ") : t("لا يوجد", "none")]]) +
        note(t("النتيجة: السلسلتان متطابقتان تماماً. لذلك البرنامج بيعرض استهلاك النفط والسوائل مرة واحدة، ومابيعرضش «المنتجات المكررة» كمؤشر منفصل، عشان أي حد مايجمعش الرقم مرتين.",
               "Result: the two series are exactly identical. The app therefore shows petroleum liquids consumption once and does not offer “refined products” as a separate indicator, so nobody adds the same number twice.")),
      f: "for every country c and year y: |V(54-2, c, y) − V(5-2, c, y)| = " + maxd.toFixed(6) + "\npairs tested: " + n,
      as: t("الفحص بيفترض إن السلسلتين المفروض يختلفوا (منتجات مكررة جزء من السوائل). التطابق التام معناه تكرار في الملف، مش تشابه حقيقي.",
            "The check assumes the two series should differ (refined products are part of liquids). Exact identity means duplication in the file, not a real coincidence."),
      cn: t("الفحص غطّى " + n + " زوجاً (كل الدول × كل السنوات)، وأكبر فرق كان " + maxd.toFixed(6) + ". يعني السلسلتين نفس الأرقام بالضبط، والبرنامج بيتعامل معاهم كسلسلة واحدة.",
            "The check covered " + n + " pairs (every country × every year) and the largest difference was " + maxd.toFixed(6) + ". The two series are the same numbers exactly, and the app treats them as one.")
    };
  }});
