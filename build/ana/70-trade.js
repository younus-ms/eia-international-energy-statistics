/* ============================================================================
   Section 7 — Trade and dependence (58–65)
   Who imports what, how far each country depends on imported energy, and what
   the trade flows imply for the balance. Every figure is computed from the
   snapshot at render time.
   ========================================================================== */
sec("trade", "التجارة والاعتماد على الخارج", "Trade and import dependence");

ana({ sec: "trade", inds: ["gasprod", "gascons", "gasimp", "gasexp"],
  t: ["مصر: من مصدّر للغاز إلى مستورد — السنة اللي الإشارة اتقلبت", "Egypt: from gas exporter to importer — the year the sign flipped"],
  s: ["صافي تجارة الغاز كل سنة (التصدير ناقص الاستيراد)، وسنة عبور الصفر، وحجم التحول من قمة التصدير لآخر سنة.",
      "Net gas trade every year (exports minus imports), the year it crossed zero, and the size of the swing from the export peak to the latest year."],
  ex: { what: ["بيطرح استيراد الغاز من تصديره في كل سنة، ويدور على السنة اللي الناتج عدّ فيها من موجب لسالب (أو العكس)، ويقيس حجم التحول بين أعلى سنة تصدير وآخر سنة.",
               "It subtracts gas imports from gas exports in every year, finds the year the result crossed from positive to negative (or back), and measures the swing between the best export year and the latest year."],
        ana: ["زي حسابك مع محل واحد: سنين بتاخد منه أكتر مما بتديله، وسنين العكس. المهم متى اتقلب الرصيد، مش الرقم في سنة واحدة.",
              "Like an account with one shop: some years you take more than you give, other years the reverse. What matters is when the balance flipped, not one year's number."],
        where: ["EIA، سلسلتا <code>26-4</code> (تصدير) و<code>26-3</code> (استيراد) لمصر، مليار متر مكعب، من 1990.",
               "EIA series <code>26-4</code> (exports) and <code>26-3</code> (imports) for Egypt, billion cubic metres, from 1990."],
        why: ["صافي التجارة هو اللي بيحدد هل الغاز مصدر دخل للدولة ولا بند في فاتورة الواردات، وأي تحول فيه بيغيّر أولويات الاستثمار في الحقول والمصانع.",
              "Net trade decides whether gas is a source of income or a line in the import bill, and a flip changes the priorities for investment in fields and plants."] },
  run: function () {
    var ys = years("gascons", "EGY").filter(function (y) { return netOf("gasexp", "gasimp", "EGY", y) !== null; });
    if (ys.length < 5) return { html: note(t("لا توجد بيانات كافية لتجارة الغاز.", "Not enough gas-trade data.")) };
    var flips = [], prev = null, best = null, rows = [];
    ys.forEach(function (y) {
      var n = netOf("gasexp", "gasimp", "EGY", y);
      if (prev !== null && ((prev >= 0 && n < 0) || (prev < 0 && n >= 0))) flips.push(y);
      prev = n;
      if (!best || n > best.v) best = { y: y, v: n };
    });
    var y0 = ys[0], y1 = ys[ys.length - 1];
    var n0 = netOf("gasexp", "gasimp", "EGY", y0), n1 = netOf("gasexp", "gasimp", "EGY", y1);
    var cum = 0;
    ys.forEach(function (y) { if (y > 2015) cum += netOf("gasexp", "gasimp", "EGY", y); });
    [y0, 2010, 2014, 2015, 2020, y1].forEach(function (y) {
      if (ys.indexOf(y) < 0) return;
      rows.push([String(y), fmt(val("gasexp", "EGY", y), 2), fmt(val("gasimp", "EGY", y), 2), sgn(netOf("gasexp", "gasimp", "EGY", y), 2)]);
    });
    return {
      html: figs([[t("الصافي " + y0, "Net " + y0), sgn(n0, 2), "BCM", "26-4 − 26-3 · " + y0],
                  [t("أعلى صافي تصدير", "Best net export"), sgn(best.v, 2), "BCM", "26-4 − 26-3 · " + best.y],
                  [t("الصافي " + y1, "Net " + y1), sgn(n1, 2), "BCM", "26-4 − 26-3 · " + y1],
                  [t("حجم التحول", "Swing"), sgn(n1 - best.v, 2), "BCM", best.y + "→" + y1],
                  [t("سنوات العبور", "Crossing years"), flips.length ? flips.join(", ") : t("لا يوجد", "none"), "", t("محسوب", "computed")]]) +
        tbl([t("السنة", "Year"), t("التصدير", "Exports"), t("الاستيراد", "Imports"), t("الصافي", "Net")], rows),
      f: "net(y) = exports(y) − imports(y)\nnet(" + y1 + ") = " + fmt(val("gasexp", "EGY", y1), 2) + " − " + fmt(val("gasimp", "EGY", y1), 2) + " = " + sgn(n1, 2) + " BCM\n" +
        "net(" + best.y + ") = " + fmt(val("gasexp", "EGY", best.y), 2) + " − " + fmt(val("gasimp", "EGY", best.y), 2) + " = " + sgn(best.v, 2) + " BCM",
      as: t("الصافي تجارة فقط: مش شامل تغير المخزون ولا الفاقد في الإسالة. الاتنين منشورين من EIA بنفس الوحدة، فالناتج مباشر.",
            "The net is trade only: it excludes stock changes and liquefaction losses. Both flows are published by EIA in the same unit, so the result is direct."),
      cn: t("صافي تجارة الغاز عند مصر انتقل من " + sgn(best.v, 2) + " مليار متر مكعب في " + best.y + " إلى " + sgn(n1, 2) + " في " + y1 +
            "، أي تحول بمقدار " + fmt(Math.abs(n1 - best.v), 2) + " مليار متر مكعب" +
            (flips.length ? "، والإشارة اتقلبت في " + flips.join(" و") + "." : ".") +
            " ومجموع الصافي من 2016 لـ" + y1 + " " + (cum < 0 ? "استيراد صافٍ بـ" + fmt(Math.abs(cum), 2) + " مليار" : "تصدير صافٍ بـ" + fmt(cum, 2) + " مليار") +
            "، وده اللي بيحوّل الغاز من بند دخل لبند في فاتورة الواردات.",
            "Egypt's net gas trade moved from " + sgn(best.v, 2) + " bcm in " + best.y + " to " + sgn(n1, 2) + " in " + y1 +
            ", a swing of " + fmt(Math.abs(n1 - best.v), 2) + " bcm" +
            (flips.length ? ", with the sign flipping in " + flips.join(" and ") + "." : ".") +
            " The net over 2016–" + y1 + " is " + (cum < 0 ? "an import of " + fmt(Math.abs(cum), 2) + " bcm" : "an export of " + fmt(cum, 2) + " bcm") +
            ", which is what turns gas from an income line into an import-bill line.")
    };
  }});

ana({ sec: "trade", inds: ["gascons", "gasimp"],
  t: ["نسبة الاعتماد على الغاز المستورد في مصر", "Egypt's dependence on imported gas"],
  s: ["الاستيراد مقسوماً على الاستهلاك كل سنة، وأول سنة عدّت فيها النسبة 10%، وآخر نسبة.",
      "Imports divided by consumption every year, the first year the share passed 10%, and the latest share."],
  ex: { what: ["بيقسم كمية الغاز المستورد على الكمية المستهلكة في نفس السنة ويطلع نسبة مئوية، ويحدد أول سنة عدّت 10% وأول سنة عدّت 25%.",
               "It divides imported gas by gas consumed in the same year to get a percentage, and finds the first year it passed 10% and the first that passed 25%."],
        ana: ["زي ما تقول إن ربع اللي بتاكله بيتشرى من بره: النسبة أوضح من رقم الاستيراد لوحده، لأنها بتتحرك مع حجم الاستهلاك.",
              "Like saying a quarter of what you eat is bought from outside: the share says more than the import figure alone, because it moves with consumption."],
        where: ["EIA، سلسلتا <code>26-3</code> و<code>26-2</code> لمصر، مليار متر مكعب.",
               "EIA series <code>26-3</code> and <code>26-2</code> for Egypt, billion cubic metres."],
        why: ["النسبة دي بتقول قد إيه استقرار الكهرباء والمصانع بقى مربوط بسوق برّه الحدود، مش بكمية الحقل المحلي.",
              "The share says how far electricity and factories are now tied to a market outside the border rather than to domestic field output."] },
  run: function () {
    var ys = years("gascons", "EGY").filter(function (y) { return sharePct("gasimp", "gascons", "EGY", y) !== null; });
    if (ys.length < 5) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var y1 = ys[ys.length - 1];
    var s10 = firstYear("gascons", "EGY", function (v, y) { var s = sharePct("gasimp", "gascons", "EGY", y); return s !== null && s >= 10; });
    var s25 = firstYear("gascons", "EGY", function (v, y) { var s = sharePct("gasimp", "gascons", "EGY", y); return s !== null && s >= 25; });
    var s1 = sharePct("gasimp", "gascons", "EGY", y1);
    var rows = [];
    ys.forEach(function (y) {
      var s = sharePct("gasimp", "gascons", "EGY", y);
      if (y >= 2014) rows.push([String(y), fmt(val("gascons", "EGY", y), 2), fmt(val("gasimp", "EGY", y), 2), pct(s, 1)]);
    });
    return {
      html: figs([[t("النسبة " + (s10 ? s10.y : y1), "Share " + (s10 ? s10.y : y1)), pct(s10 ? sharePct("gasimp", "gascons", "EGY", s10.y) : s1, 1), "", "26-3 ÷ 26-2"],
                  [t("النسبة " + y1, "Share " + y1), pct(s1, 1), "", "26-3 ÷ 26-2"],
                  [t("أول سنة فوق 10%", "First year above 10%"), s10 ? String(s10.y) : t("لم تحدث", "none"), "", t("محسوب", "computed")],
                  [t("أول سنة فوق 25%", "First year above 25%"), s25 ? String(s25.y) : t("لم تحدث", "none"), "", t("محسوب", "computed")],
                  [t("الاستيراد " + y1, "Imports " + y1), fmt(val("gasimp", "EGY", y1), 2), "BCM", "26-3 · " + y1]]) +
        tbl([t("السنة", "Year"), t("الاستهلاك", "Consumption"), t("الاستيراد", "Imports"), t("نسبة الاعتماد", "Import share")], rows),
      f: "share(y) = imports(y) ÷ consumption(y) × 100\nshare(" + y1 + ") = " + fmt(val("gasimp", "EGY", y1), 2) + " ÷ " + fmt(val("gascons", "EGY", y1), 2) + " × 100 = " + pct(s1, 1),
      as: t("الاستيراد والاستهلاك بنفس الوحدة ونفس المصدر. النسبة مش صافي اعتماد: البلد ممكن يستورد ويصدّر في نفس السنة، والنسبة بتشوف الاستيراد بس.",
            "Imports and consumption are in the same unit from the same source. The share is not net dependence: a country can import and export in the same year, and the share only sees imports."),
      cn: t("مصر بتستورد " + pct(s1, 1) + " من استهلاكها من الغاز في " + y1 + "، مقابل صفر قبل " + (s10 ? s10.y : y1) +
            ". كل مليار متر مكعب استهلاك زيادة في السنين الجاية، بنفس النسبة، معناه " + fmt(s1 / 100, 2) + " مليار مستورد إضافي.",
            "Egypt imports " + pct(s1, 1) + " of its gas consumption in " + y1 + ", against zero before " + (s10 ? s10.y : y1) +
            ". Every extra bcm of consumption in the coming years, at the same share, means " + fmt(s1 / 100, 2) + " bcm of extra imports.")
    };
  }});

ana({ sec: "trade", inds: ["gascons", "gasimp"],
  t: ["الاعتماد على الغاز المستورد في الدول الاثنتي عشرة", "Dependence on imported gas across the twelve countries"],
  s: ["الاستيراد كنسبة من الاستهلاك في آخر سنة لكل دولة، مرتّبة، وعدد الدول اللي فوق 90%.",
      "Imports as a share of consumption in each country's latest year, sorted, and how many sit above 90%."],
  ex: { what: ["بيحسب لكل دولة نسبة الاستيراد من الاستهلاك في آخر سنة عندها، ويرتّب الدول، ويعدّ اللي فوق 90% واللي عندها صفر استيراد.",
               "For each country it computes imports as a share of consumption in that country's latest year, ranks the countries, and counts those above 90% and those with no imports at all."],
        ana: ["زي ما ترتّب بيوت الشارع حسب نسبة الميه اللي بتوصلها من الشبكة الرئيسية: فيه بيت مستقل تماماً، وبيت مش مربوط غير بالشبكة.",
              "Like ranking the houses on a street by how much water arrives from the mains: one is fully independent, another is connected to nothing else."],
        where: ["EIA، سلسلتا <code>26-3</code> و<code>26-2</code> لكل دولة، آخر سنة متاحة لكل واحدة (مش سنة واحدة للجميع).",
               "EIA series <code>26-3</code> and <code>26-2</code> for each country, using each country's own latest year rather than one common year."],
        why: ["النسبة بتفرّق بين دولة عندها غاز محلي وبتستورد تكملة، ودولة شبكتها كلها على أنبوب برّه الحدود، والاتنين بيبانوا أرقام متشابهة في جدول الاستيراد.",
              "The share separates a country with domestic gas that imports the rest from one whose grid runs entirely on a pipeline from outside, and the two look similar in an import table."] },
  run: function () {
    var rows = [], vals = [];
    CTC.forEach(function (c) {
      var L = latest("gascons", c);
      if (!L || !L.v) return;
      var s = sharePct("gasimp", "gascons", c, L.y);
      if (s === null) s = 0;
      rows.push({ c: c, y: L.y, s: s, cons: L.v });
      vals.push(s);
    });
    if (rows.length < 4) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    rows.sort(function (a, b) { return b.s - a.s; });
    var over90 = rows.filter(function (r) { return r.s >= 90; }).length;
    var zero = rows.filter(function (r) { return r.s <= 0.5; }).length;
    var over100 = rows.filter(function (r) { return r.s > 100; });
    var med = median(vals);
    return {
      html: figs([[t("عدد الدول فوق 90%", "Countries above 90%"), String(over90), t("من " + rows.length, "of " + rows.length), t("محسوب", "computed")],
                  [t("دول بلا استيراد", "Countries with no imports"), String(zero), "", t("محسوب", "computed")],
                  [t("وسيط النسب", "Median share"), pct(med, 1), "", t("محسوب", "computed")],
                  [t("أعلى نسبة", "Highest share"), pct(rows[0].s, 1) + " · " + cname(rows[0].c), "", String(rows[0].y)]]) +
        tbl([t("الدولة", "Country"), t("السنة", "Year"), t("الاستهلاك", "Consumption"), t("الاستيراد", "Imports"), t("النسبة", "Share")],
          rows.map(function (r) { return [cname(r.c), String(r.y), fmt(r.cons, 2), fmt(val("gasimp", r.c, r.y), 2), pct(r.s, 1)]; })) +
        (over100.length ? note(t("<b>تنبيه حسابي:</b> في " + over100.length + " دولة (" + over100.map(function (r) { return cname(r.c) + " " + pct(r.s, 1); }).join(" · ") +
          ") الاستيراد أكبر من الاستهلاك. ده ممكن يكون إعادة تصدير أو تغير مخزون، لكن بنسبة الاستيراد لوحدها الرقم بيبقى فوق 100% ومش معناه اعتماد كامل.",
          "<b>Accounting flag:</b> in " + over100.length + " countr" + (over100.length === 1 ? "y" : "ies") + " (" + over100.map(function (r) { return cname(r.c) + " " + pct(r.s, 1); }).join(" · ") +
          ") imports exceed consumption. That can be re-export or stock change, but read on its own the import ratio goes above 100% and does not mean full dependence.")) : ""),
      f: "share = imports ÷ consumption × 100, per country, latest year with consumption\n" + rows.slice(0, 4).map(function (r) {
        return cname(r.c) + ": " + fmt(val("gasimp", r.c, r.y), 2) + " ÷ " + fmt(r.cons, 2) + " × 100 = " + pct(r.s, 1);
      }).join("\n"),
      as: t("كل دولة بسنتها، مش بسنة موحدة، لأن السنوات مش واحدة. الدول اللي استهلاكها صفر مش داخلة في الحساب.",
            "Each country uses its own year rather than one common year, because the years differ. Countries with zero consumption are left out."),
      cn: t("الاعتماد على الغاز المستورد مش توزيع طبيعي: " + over90 + " دولة من " + rows.length + " فوق 90%، و" + zero + " عندها صفر استيراد، والوسيط " + pct(med, 1) +
            ". يعني النطاق بين الاستقلال الكامل والاعتماد شبه الكامل، ومفيش دولة في النص غير " + (rows.length - over90 - zero) + ".",
            "Import dependence is not spread evenly: " + over90 + " of " + rows.length + " countries sit above 90%, " + zero + " import nothing, and the median is " + pct(med, 1) +
            ". The range runs from full independence to near-total dependence, with only " + (rows.length - over90 - zero) + " in between.")
    };
  }});

ana({ sec: "trade", inds: ["oilprod", "oilcons"],
  t: ["فجوة النفط في مصر: أول سنة عجز وحجمها النهارده", "Egypt's oil gap: the first deficit year and its size today"],
  s: ["الاستهلاك ناقص الإنتاج كل سنة، وأول سنة بقى الاستهلاك أكبر من الإنتاج، والفجوة كنسبة من الاستهلاك.",
      "Consumption minus production every year, the first year consumption exceeded production, and the gap as a share of consumption."],
  ex: { what: ["بيطرح إنتاج السوائل من استهلاكها في كل سنة، ويطلع أول سنة بقى الفرق موجب، ويقيس الفجوة الأخيرة كنسبة من الاستهلاك.",
               "It subtracts liquids production from consumption each year, finds the first year the difference turned positive, and measures the latest gap as a share of consumption."],
        ana: ["زي بيت مصروفه أكبر من دخله: الفجوة مش كارثة في سنة، لكنها بتتحول لاستيراد ثابت كل شهر لو استمرت.",
              "Like a household that spends more than it earns: one year's gap is not a disaster, but it turns into a standing import bill if it persists."],
        where: ["EIA، سلسلتا <code>53-1</code> و<code>5-2</code> لمصر، ألف برميل يومياً، نفس الوحدة.",
               "EIA series <code>53-1</code> and <code>5-2</code> for Egypt, thousand barrels per day, the same unit."],
        why: ["الفجوة هي اللي بتحدد حجم المنتجات البترولية اللي لازم تتشرى من برّه كل سنة، ومش ممكن تتغطى من الإنتاج المحلي.",
              "The gap sets how much refined product has to be bought from outside every year, and domestic output cannot cover it."] },
  run: function () {
    var ys = years("oilcons", "EGY").filter(function (y) { return val("oilprod", "EGY", y) !== null; });
    if (ys.length < 5) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var y1 = ys[ys.length - 1];
    var first = null, rows = [];
    ys.forEach(function (y) {
      var g = val("oilcons", "EGY", y) - val("oilprod", "EGY", y);
      if (g > 0 && !first) first = { y: y, g: g };
      if ([1980, 1993, 2000, 2010, 2015, 2020, y1].indexOf(y) >= 0) rows.push([String(y), fmt(val("oilprod", "EGY", y), 1), fmt(val("oilcons", "EGY", y), 1), sgn(g, 1)]);
    });
    var g1 = val("oilcons", "EGY", y1) - val("oilprod", "EGY", y1);
    var sh = g1 / val("oilcons", "EGY", y1) * 100;
    var peak = null;
    ys.forEach(function (y) { var g = val("oilcons", "EGY", y) - val("oilprod", "EGY", y); if (!peak || g > peak.g) peak = { y: y, g: g }; });
    return {
      html: figs([[t("أول سنة عجز", "First deficit year"), first ? String(first.y) : t("لا يوجد", "none"), "", t("محسوب", "computed")],
                  [t("الفجوة " + y1, "Gap " + y1), fmt(g1, 1), t("ألف ب/ي", "kb/d"), "5-2 − 53-1 · " + y1],
                  [t("الفجوة كنسبة من الاستهلاك", "Gap as a share"), pct(sh, 1), "", t("محسوب", "computed")],
                  [t("أكبر فجوة", "Largest gap"), fmt(peak.g, 1), t("ألف ب/ي", "kb/d"), String(peak.y)],
                  [t("الإنتاج " + y1, "Production " + y1), fmt(val("oilprod", "EGY", y1), 1), t("ألف ب/ي", "kb/d"), "53-1 · " + y1]]) +
        tbl([t("السنة", "Year"), t("الإنتاج", "Production"), t("الاستهلاك", "Consumption"), t("الفجوة", "Gap")], rows),
      f: "gap(y) = consumption(y) − production(y)\ngap(" + y1 + ") = " + fmt(val("oilcons", "EGY", y1), 1) + " − " + fmt(val("oilprod", "EGY", y1), 1) + " = " + fmt(g1, 1) + " kb/d\n" +
        "share = gap ÷ consumption = " + fmt(g1, 1) + " ÷ " + fmt(val("oilcons", "EGY", y1), 1) + " = " + pct(sh, 1),
      as: t("الاتنين نفس الوحدة ونفس المصدر. الفجوة مش صافي واردات: مصر بتصدّر منتجات وبتستورد خام ومنتجات في نفس السنة، والفجوة بتقيس الفرق الكلي بس.",
            "Both are in the same unit from the same source. The gap is not net imports: Egypt exports some products and imports crude and products in the same year, and the gap measures only the total difference."),
      cn: t("الاستهلاك عدّى الإنتاج في " + (first ? first.y : "—") + "، والفجوة وصلت " + fmt(g1, 1) + " ألف برميل يومياً في " + y1 +
            "، أي " + pct(sh, 1) + " من الاستهلاك، وأكبر فجوة كانت " + peak.y + " بـ" + fmt(peak.g, 1) +
            ". الرقم ده هو الحجم الأدنى اللي لازم يتغطى من برّه الحدود كل سنة.",
            "Consumption passed production in " + (first ? first.y : "—") + ", and the gap reached " + fmt(g1, 1) + " thousand barrels a day in " + y1 +
            ", which is " + pct(sh, 1) + " of consumption; the widest gap was " + peak.y + " at " + fmt(peak.g, 1) +
            ". That figure is the minimum volume that has to be covered from outside the border every year.")
    };
  }});

ana({ sec: "trade", inds: ["oilcons", "gasoline", "distillate", "resid", "lpg"],
  t: ["مزيج المنتجات البترولية في مصر: اللي اتغير واللي فضل", "Egypt's refined product mix: what moved and what did not"],
  s: ["نصيب البنزين والسولار والمازوت والبوتاجاز من الاستهلاك في 2000 و2025، وحجم «المنتجات الأخرى» اللي مش مفصّلة.",
      "The share of gasoline, diesel, heavy fuel oil and LPG in consumption in 2000 and 2025, plus the size of the undivided “other products”."],
  ex: { what: ["بيحسب نصيب كل منتج من إجمالي استهلاك السوائل في سنتين، والفرق بين السنتين لكل منتج، والفجوة اللي فاضلة بين مجموع الأربعة والإجمالي.",
               "It computes each product's share of total liquids consumption in two years, the change in each share, and the gap left between the four products and the total."],
        ana: ["زي ما تقسم مصروف البيت على بنود: أكل، مواصلات، كهرباء، وتلاقي دايماً بند «متنوع» ما حدش فصّله.",
              "Like splitting a household budget into food, transport, electricity, and always finding a “miscellaneous” line nobody itemised."],
        where: ["EIA، سلاسل <code>62-2</code> (بنزين) و<code>65-2</code> (سولار) و<code>66-2</code> (مازوت) و<code>67-2</code> (بوتاجاز) و<code>5-2</code> (الإجمالي)، لمصر.",
               "EIA series <code>62-2</code> (gasoline), <code>65-2</code> (distillate), <code>66-2</code> (residual), <code>67-2</code> (LPG) and <code>5-2</code> (total), for Egypt."],
        why: ["البنزين والسولار هما اللي بيحددوا فاتورة الاستيراد وحساسية الموازنة لأي تغير في السعر، والمازوت بيرتبط بمحطات الكهرباء القديمة.",
              "Gasoline and diesel drive the import bill and the budget's sensitivity to price, while heavy fuel oil is tied to older power stations."] },
  run: function () {
    var y1 = latest("oilcons", "EGY");
    if (!y1) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var yb = 2000, yy = y1.y;
    var P = [["gasoline", t("بنزين", "Gasoline")], ["distillate", t("سولار", "Diesel")], ["resid", t("مازوت", "Heavy fuel oil")], ["lpg", t("بوتاجاز", "LPG")]];
    var rows = [], tot0 = val("oilcons", "EGY", yb), tot1 = val("oilcons", "EGY", yy);
    if (tot0 === null) return { html: note(t("لا توجد بيانات لسنة المقارنة.", "No data for the comparison year.")) };
    var sum0 = 0, sum1 = 0;
    P.forEach(function (p) {
      var a = val(p[0], "EGY", yb), b = val(p[0], "EGY", yy);
      if (a !== null) sum0 += a;
      if (b !== null) sum1 += b;
      rows.push([p[1], fmt(a, 1), pct(a / tot0 * 100, 1), fmt(b, 1), pct(b / tot1 * 100, 1),
        sgn((b / tot1 - a / tot0) * 100, 1) + " " + t("نقطة", "pts")]);
    });
    var other0 = tot0 - sum0, other1 = tot1 - sum1;
    rows.push([{ html: "<i>" + t("منتجات أخرى (باقي الفرق)", "Other products (remainder)") + "</i>" }, fmt(other0, 1), pct(other0 / tot0 * 100, 1), fmt(other1, 1), pct(other1 / tot1 * 100, 1),
      sgn((other1 / tot1 - other0 / tot0) * 100, 1) + " " + t("نقطة", "pts")]);
    rows.push([{ html: "<b>" + t("الإجمالي", "Total") + "</b>" }, fmt(tot0, 1), "100%", fmt(tot1, 1), "100%", ""]);
    return {
      html: figs([[t("نصيب السولار " + yb, "Diesel share " + yb), pct(val("distillate", "EGY", yb) / tot0 * 100, 1), "", "65-2 ÷ 5-2"],
                  [t("نصيب السولار " + yy, "Diesel share " + yy), pct(val("distillate", "EGY", yy) / tot1 * 100, 1), "", "65-2 ÷ 5-2"],
                  [t("نصيب المازوت " + yb, "Residual share " + yb), pct(val("resid", "EGY", yb) / tot0 * 100, 1), "", "66-2 ÷ 5-2"],
                  [t("نصيب المازوت " + yy, "Residual share " + yy), pct(val("resid", "EGY", yy) / tot1 * 100, 1), "", "66-2 ÷ 5-2"],
                  [t("المنتجات الأخرى " + yy, "Other products " + yy), pct(other1 / tot1 * 100, 1), "", t("باقي الفرق", "remainder")]]) +
        tbl([t("المنتج", "Product"), t("ألف ب/ي " + yb, "kb/d " + yb), t("النصيب", "Share"), t("ألف ب/ي " + yy, "kb/d " + yy), t("النصيب", "Share"), t("التغير", "Change")], rows),
      f: "share = product(y) ÷ total consumption(y) × 100\nother(y) = total(y) − (gasoline + distillate + residual + LPG)\n" +
        "other(" + yy + ") = " + fmt(tot1, 1) + " − " + fmt(sum1, 1) + " = " + fmt(other1, 1) + " kb/d",
      as: t("المنتجات الأربعة منشورة كسلاسل مستقلة، و«المنتجات الأخرى» هي باقي الفرق ومش سلسلة منشورة: فيها وقود الطائرات والنافتا والأسفلت وزيوت التزييت.",
            "The four products are published as separate series; “other products” is the remainder and is not a published series: it holds jet fuel, naphtha, bitumen and lubricants."),
      cn: t("نصيب السولار ارتفع من " + pct(val("distillate", "EGY", yb) / tot0 * 100, 1) + " إلى " + pct(val("distillate", "EGY", yy) / tot1 * 100, 1) +
            " بين " + yb + " و" + yy + "، ونصيب المازوت نزل من " + pct(val("resid", "EGY", yb) / tot0 * 100, 1) + " إلى " + pct(val("resid", "EGY", yy) / tot1 * 100, 1) +
            "، والمنتجات غير المفصّلة " + pct(other1 / tot1 * 100, 1) + " من الاستهلاك في " + yy + ". يعني الضغط على فاتورة الاستيراد بقى في السولار أكتر من المازوت.",
            "The diesel share rose from " + pct(val("distillate", "EGY", yb) / tot0 * 100, 1) + " to " + pct(val("distillate", "EGY", yy) / tot1 * 100, 1) +
            " between " + yb + " and " + yy + ", the heavy fuel oil share fell from " + pct(val("resid", "EGY", yb) / tot0 * 100, 1) + " to " + pct(val("resid", "EGY", yy) / tot1 * 100, 1) +
            ", and undivided products are " + pct(other1 / tot1 * 100, 1) + " of consumption in " + yy + ". The pressure on the import bill has shifted to diesel more than heavy fuel oil.")
    };
  }});

ana({ sec: "trade", inds: ["gasprod", "gascons", "gasimp", "gasexp"],
  t: ["ميزان الغاز: هل الأرقام بتقفل؟", "The gas balance: do the numbers close?"],
  s: ["الإنتاج زائد الاستيراد ناقص التصدير ناقص الاستهلاك، لكل دولة، وأكبر فرق متبقي وأين يقع.",
      "Production plus imports minus exports minus consumption, for every country, with the largest residual and where it sits."],
  ex: { what: ["بيجمع الإنتاج والاستيراد، ويطرح التصدير والاستهلاك، ويشوف الفرق المتبقي لكل دولة في آخر سنة، ويحدد أكبرها.",
               "It adds production and imports, subtracts exports and consumption, and looks at the leftover difference for each country in its latest year, naming the largest."],
        ana: ["زي ما تقفل صندوق نقدية آخر اليوم: لو الفرق مش صفر، يا إما فيه مصروف مش مسجّل، يا إما فيه مبلغ في الطريق.",
              "Like closing a cash box at the end of the day: a non-zero difference means either an unrecorded expense or money in transit."],
        where: ["EIA، سلاسل <code>26-1</code> و<code>26-2</code> و<code>26-3</code> و<code>26-4</code>، مليار متر مكعب، آخر سنة متاحة لكل دولة.",
               "EIA series <code>26-1</code>, <code>26-2</code>, <code>26-3</code> and <code>26-4</code>, billion cubic metres, each country's latest year."],
        why: ["لو الفرق كبير، معناها إن أرقام الغاز مش متسقة مع بعضها، وأي تحليل بيستخدمها لازم يقول ده بدل ما يفترض إنها مقفولة.",
              "A large residual means the gas figures are not mutually consistent, and any analysis using them has to say so rather than assume they close."] },
  run: function () {
    var rows = [], worst = null, absSum = 0, n = 0;
    CTC.forEach(function (c) {
      var L = latest("gascons", c);
      if (!L || !L.v) return;
      var p = val("gasprod", c, L.y), i = val("gasimp", c, L.y), e = val("gasexp", c, L.y), k = L.v;
      if (p === null) return;
      var r = p + (i === null ? 0 : i) - (e === null ? 0 : e) - k;
      rows.push({ c: c, y: L.y, p: p, i: i, e: e, k: k, r: r });
      absSum += Math.abs(r); n++;
      if (!worst || Math.abs(r) > Math.abs(worst.r)) worst = { c: c, y: L.y, r: r };
    });
    if (n < 4) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    rows.sort(function (a, b) { return Math.abs(b.r) - Math.abs(a.r); });
    var meanAbs = absSum / n;
    var big = rows.filter(function (r) { return Math.abs(r.r) >= 0.5; }).length;
    return {
      html: figs([[t("عدد الدول", "Countries checked"), String(n), "", t("محسوب", "computed")],
                  [t("متوسط الفرق المطلق", "Mean absolute residual"), fmt(meanAbs, 3), "BCM", t("محسوب", "computed")],
                  [t("أكبر فرق", "Largest residual"), sgn(worst.r, 2) + " · " + cname(worst.c), "BCM", String(worst.y)],
                  [t("دول بفرق ≥ 0.5", "Countries at ≥ 0.5"), String(big), t("من " + n, "of " + n), t("محسوب", "computed")]]) +
        tbl([t("الدولة", "Country"), t("السنة", "Year"), t("الإنتاج", "Production"), t("استيراد", "Imports"), t("تصدير", "Exports"),
             t("الاستهلاك", "Consumption"), t("الفرق", "Residual")],
          rows.map(function (r) { return [cname(r.c), String(r.y), fmt(r.p, 2), fmt(r.i, 2), fmt(r.e, 2), fmt(r.k, 2), sgn(r.r, 3)]; })),
      f: "residual = production + imports − exports − consumption\n" + cname(worst.c) + " " + worst.y + ": " + fmt(worst.p, 2) + " + " + fmt(worst.i, 2) + " − " + fmt(worst.e, 2) + " − " + fmt(worst.k, 2) + " = " + sgn(worst.r, 3),
      as: t("الفرق المتوقع إنه يمثل تغير المخزون والفاقد في الإسالة وإعادة التصدير، ومش متاح في الملف كأرقام منفصلة عشان يتأكد.",
            "The residual is expected to hold stock changes, liquefaction losses and re-exports, none of which the file carries as separate figures to check against."),
      cn: t("ميزان الغاز بيقفل في معظم الدول بفرق صغير: متوسط الفرق المطلق " + fmt(meanAbs, 3) + " مليار متر مكعب، و" + big + " دول بس بفرق نصف مليار أو أكتر. أكبر فرق عند " + cname(worst.c) +
            " سنة " + worst.y + " بمقدار " + sgn(worst.r, 2) + "، فالبيانات صالحة للاستخدام مع تسجيل الفرق، مش مقفولة تماماً.",
            "The gas balance closes in most countries with a small residual: the mean absolute residual is " + fmt(meanAbs, 3) + " bcm, and only " + big + " countries show half a bcm or more. The largest is " + cname(worst.c) +
            " in " + worst.y + " at " + sgn(worst.r, 2) + ", so the data are usable with the residual recorded, not perfectly closed.")
    };
  }});

ana({ sec: "trade", inds: ["gasprod", "gasimp", "gasexp"],
  t: ["مين بيصدّر الغاز ومين بيستورده: الترتيب والصافي", "Who exports gas and who imports it: ranking and net position"],
  s: ["صافي التجارة لكل دولة في آخر سنة، والمسافة بين أكبر مصدّر وأكبر مستورد، وتركيز الصادرات.",
      "Net trade for every country in its latest year, the distance between the largest net exporter and the largest net importer, and how concentrated the exports are."],
  ex: { what: ["بيحسب صافي التجارة (التصدير ناقص الاستيراد) لكل دولة في آخر سنة، ويرتّبهم، ويحسب معامل تركيز على الصادرات الصافية.",
               "It computes net trade (exports minus imports) for each country in its latest year, ranks them, and computes a concentration index on net exports."],
        ana: ["زي ما تعرف مين في العيلة اللي بيدفع ومين اللي بياخد في آخر الشهر: الرصيد هو اللي يفرق، مش إجمالي اللي اتدفع.",
              "Like working out who in a family paid in and who drew out at the end of the month: the net position is what matters, not the gross amount moved."],
        where: ["EIA، سلاسل <code>26-4</code> و<code>26-3</code> لكل دولة، مليار متر مكعب.",
               "EIA series <code>26-4</code> and <code>26-3</code> for every country, billion cubic metres."],
        why: ["التركيز معناه إن سوق الغاز في المنطقة بيتحكم فيه عدد صغير من البلدان، وأي تعطل عند واحد منهم بيوصل لغيره بسرعة.",
              "Concentration means the region's gas market is governed by a few countries, and a disruption in one reaches the others quickly."] },
  run: function () {
    var rows = [], pos = [];
    CTC.forEach(function (c) {
      var L = latest("gascons", c);
      if (!L || !L.v) return;
      var n = netOf("gasexp", "gasimp", c, L.y);
      if (n === null) return;
      rows.push({ c: c, y: L.y, n: n });
      if (n > 0) pos.push(n);
    });
    if (rows.length < 4) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    rows.sort(function (a, b) { return b.n - a.n; });
    var h = hhiOf(pos);
    var exp = rows.filter(function (r) { return r.n > 0; }), imp = rows.filter(function (r) { return r.n < 0; });
    var top = rows[0], bot = rows[rows.length - 1];
    return {
      html: figs([[t("أكبر مصدّر صافٍ", "Largest net exporter"), fmt(top.n, 2) + " · " + cname(top.c), "BCM", String(top.y)],
                  [t("أكبر مستورد صافٍ", "Largest net importer"), sgn(bot.n, 2) + " · " + cname(bot.c), "BCM", String(bot.y)],
                  [t("مصدّرون / مستوردون", "Exporters / importers"), exp.length + " / " + imp.length, "", t("محسوب", "computed")],
                  [t("تركيز الصادرات", "Export concentration"), fmt(h, 0), t("من 10000", "of 10,000"), t("هيرفندال", "Herfindahl")],
                  [t("نصيب أكبر مصدّر", "Top exporter share"), pct(top.n / exp.reduce(function (s, r) { return s + r.n; }, 0) * 100, 1), "", t("محسوب", "computed")]]) +
        tbl([t("الدولة", "Country"), t("السنة", "Year"), t("تصدير", "Exports"), t("استيراد", "Imports"), t("الصافي", "Net"), t("الموقف", "Position")],
          rows.map(function (r) {
            return [cname(r.c), String(r.y), fmt(val("gasexp", r.c, r.y), 2), fmt(val("gasimp", r.c, r.y), 2), sgn(r.n, 2),
              r.n > 0 ? t("مصدّر", "exporter") : r.n < 0 ? t("مستورد", "importer") : t("متوازن", "balanced")];
          })),
      f: "net(c) = exports(c) − imports(c), latest year with consumption\nHHI = Σ (net export share)² × 10000\n" +
        cname(top.c) + ": " + fmt(val("gasexp", top.c, top.y), 2) + " − " + fmt(val("gasimp", top.c, top.y), 2) + " = " + fmt(top.n, 2) + " bcm",
      as: t("الصافي مش إجمالي التداول: دولة بتستورد وبتصدّر في نفس السنة بتظهر بصافيها، والتركيز محسوب على الصادرات الصافية فقط.",
            "The net is not gross trade: a country that both imports and exports in the same year appears at its net, and the index is computed on net exports only."),
      cn: t(exp.length + " دول مصدّرة صافية و" + imp.length + " مستوردة صافية. " + cname(top.c) + " بتصدّر " + fmt(top.n, 2) + " مليار متر مكعب صافي، و" + cname(bot.c) +
            " بتستورد " + fmt(Math.abs(bot.n), 2) + ". تركيز الصادرات " + fmt(h, 0) + " من 10000، وأكبر مصدّر لوحده " +
            pct(top.n / exp.reduce(function (s, r) { return s + r.n; }, 0) * 100, 1) + " من الصادرات الصافية — يعني السوق مش موزّع.",
            exp.length + " countries are net exporters and " + imp.length + " net importers. " + cname(top.c) + " exports " + fmt(top.n, 2) + " bcm net, and " + cname(bot.c) +
            " imports " + fmt(Math.abs(bot.n), 2) + ". Export concentration is " + fmt(h, 0) + " of 10,000, and the largest exporter alone holds " +
            pct(top.n / exp.reduce(function (s, r) { return s + r.n; }, 0) * 100, 1) + " of net exports, so the market is not evenly spread.")
    };
  }});

ana({ sec: "trade", inds: ["oilprod", "oilcons", "gasprod", "gascons", "gasimp", "tecons", "oilcons_mtoe", "gascons_mtoe"],
  t: ["الطاقة المستوردة في مصر بوحدة واحدة: نفط مقابل غاز", "Egypt's imported energy in one unit: oil against gas"],
  s: ["تحويل فجوة النفط وفجوة الغاز إلى طن مكافئ باستخدام معامل مستخرج من البيانات نفسها، ومقارنة الاثنين بحجم الاستهلاك الكلي.",
      "The oil gap and the gas gap converted to tonnes of oil equivalent using a factor taken from the data itself, and both compared with total consumption."],
  ex: { what: ["بيحوّل فجوة النفط (ألف برميل يومياً) وفجوة الغاز (مليار متر مكعب) لطن مكافئ، بمعامل مستخرج من زوج السلاسل اللي EIA نشرته بالوحدتين، وبعدين يقارن الاثنين ببعض وبإجمالي استهلاك الطاقة.",
               "It converts the oil gap (thousand barrels a day) and the gas gap (billion cubic metres) into tonnes of oil equivalent, using a factor taken from the pair of series EIA publishes in both units, then compares the two with each other and with total energy consumption."],
        ana: ["زي ما تحوّل مقاسين مختلفين لعملة واحدة قبل ما تقارنهم: البرميل والمتر المكعب مش ممكن يتجمعوا غير بعد التحويل.",
              "Like converting two different currencies into one before comparing them: barrels and cubic metres cannot be added until they are converted."],
        where: ["EIA: فجوة النفط من <code>5-2</code> و<code>53-1</code>، فجوة الغاز من <code>26-2</code> و<code>26-1</code>، والمعامل من <code>5-2</code> بالبرميل و<code>5-2</code> بالطن المكافئ، و<code>26-2</code> بالمتر المكعب و<code>26-2</code> بالطن المكافئ.",
               "EIA: the oil gap from <code>5-2</code> and <code>53-1</code>, the gas gap from <code>26-2</code> and <code>26-1</code>, and the factors from <code>5-2</code> in barrels against <code>5-2</code> in tonnes of oil equivalent, and <code>26-2</code> in cubic metres against <code>26-2</code> in tonnes of oil equivalent."],
        why: ["من غير وحدة مشتركة، مقارنة «أهمية النفط» بـ«أهمية الغاز» في فاتورة الاستيراد تبقى كلام؛ بالوحدة المشتركة بتبقى رقم.",
              "Without a common unit, comparing the weight of oil with the weight of gas in the import bill is talk; in a common unit it becomes a number."] },
  run: function () {
    var L = latest("oilcons", "EGY"), G = latest("gascons", "EGY");
    if (!L || !G) return { html: note(t("لا توجد بيانات كافية.", "No data.")) };
    var fo = ratio("oilcons_mtoe", "oilcons", "EGY", L.y), fg = ratio("gascons_mtoe", "gascons", "EGY", G.y);
    if (fo === null || fg === null) return { html: note(t("لا توجد بيانات كافية للمعامل.", "Not enough data for the factor.")) };
    var oilGap = val("oilcons", "EGY", L.y) - val("oilprod", "EGY", L.y);
    var gasGap = netOf("gasimp", "gasexp", "EGY", G.y); /* imports minus exports */
    var oilM = oilGap * fo, gasM = gasGap * fg;
    var te = latest("tecons", "EGY");
    var sh = te && te.v ? (oilM + gasM) / te.v * 100 : null;
    return {
      html: figs([[t("معامل النفط", "Oil factor"), fmt(fo, 4), t("طن مكافئ/برميل", "toe per barrel"), "5-2 · " + L.y],
                  [t("معامل الغاز", "Gas factor"), fmt(fg, 4), t("طن مكافئ/م³", "toe per bcm"), "26-2 · " + G.y],
                  [t("فجوة النفط", "Oil gap"), fmt(oilM, 1), "MTOE", fmt(oilGap, 1) + " kb/d"],
                  [t("فجوة الغاز المستورد", "Imported gas gap"), fmt(gasM, 1), "MTOE", fmt(gasGap, 2) + " BCM"],
                  [t("نصيبها من الاستهلاك", "Share of consumption"), sh === null ? "—" : pct(sh, 1), "", "44-2 · " + (te ? te.y : "")],
                  [t("المعامل النظري", "Theoretical factor"), fmt(1 / 7.33, 4), t("طن مكافئ/برميل", "toe per barrel"), t("مرجعي", "reference")]]) +
        note(t("<b>المعامل من البيانات نفسها:</b> EIA بتنشر نفس الكمية بالبرميل وبالطن المكافئ، والقسمة بينهم بتدي المعامل الضمني. الرقم النظري (برميل = 0.1364 طن مكافئ) مكتوب للمقارنة، والفرق بينهم " +
          (fo ? pct((fo / (1 / 7.33) - 1) * 100, 1) : "—") + " معناه إن الوكالة بتستخدم قيمة حرارية مختلفة، فمينفعش تخلط الوحدتين في نفس الجمع.",
          "<b>The factor comes from the data:</b> EIA publishes the same quantity in barrels and in tonnes of oil equivalent, and dividing one by the other gives the implied factor. The theoretical value (a barrel is 0.1364 toe) is shown for comparison; the " +
          (fo ? pct((fo / (1 / 7.33) - 1) * 100, 1) : "—") + " difference means the agency uses a different calorific value, so the two units must not be mixed in one sum.")),
      f: "factor_oil = oil in MTOE ÷ oil in kb/d = " + fmt(val("oilcons_mtoe", "EGY", L.y), 3) + " ÷ " + fmt(val("oilcons", "EGY", L.y), 1) + " = " + fmt(fo, 4) + "\n" +
        "factor_gas = gas in MTOE ÷ gas in bcm = " + fmt(val("gascons_mtoe", "EGY", G.y), 3) + " ÷ " + fmt(val("gascons", "EGY", G.y), 2) + " = " + fmt(fg, 4) + "\n" +
        "oil gap = (" + fmt(val("oilcons", "EGY", L.y), 1) + " − " + fmt(val("oilprod", "EGY", L.y), 1) + ") × " + fmt(fo, 4) + " = " + fmt(oilM, 1) + " MTOE\n" +
        "gas gap = (" + fmt(val("gasimp", "EGY", G.y), 2) + " − " + fmt(val("gasexp", "EGY", G.y), 2) + ") × " + fmt(fg, 4) + " = " + fmt(gasM, 1) + " MTOE",
      as: t("المعاملات مأخوذة من سنة واحدة (آخر سنة فيها السلاسل بالوحدتين)، والافتراض إن المعامل ثابت نسبياً بين السنين. الغاز هنا استيراد صافٍ، مش فجوة إنتاج واستهلاك.",
            "The factors come from one year (the latest with both units), assuming the factor is roughly stable across years. Gas here is net imports, not the production-consumption gap."),
      cn: t("بوحدة واحدة، فجوة النفط في مصر " + fmt(oilM, 1) + " مليون طن مكافئ وفجوة الغاز المستورد " + fmt(gasM, 1) +
            "، أي إن الغاز بقى " + (gasM > oilM ? "أكبر" : "أصغر") + " من النفط بمقدار " + fmt(Math.abs(gasM - oilM), 1) + " مليون طن مكافئ" +
            (sh === null ? "." : "، والاتنين مع بعض " + pct(sh, 1) + " من إجمالي استهلاك الطاقة سنة " + te.y + "."),
            "In one unit, Egypt's oil gap is " + fmt(oilM, 1) + " MTOE and its imported-gas gap is " + fmt(gasM, 1) +
            ", so gas is now " + (gasM > oilM ? "larger" : "smaller") + " than oil by " + fmt(Math.abs(gasM - oilM), 1) + " MTOE" +
            (sh === null ? "." : ", and together they are " + pct(sh, 1) + " of total energy consumption in " + te.y + "."))
    };
  }});
