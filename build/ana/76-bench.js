/* ============================================================================
   Section 10 — Ranking across countries (82–89)
   Where each country stands inside the group of twelve, and how far the
   leader is from the rest. Ranks are recomputed at render time from the
   snapshot, never stored.
   ========================================================================== */
sec("bench", "الترتيب بين الدول", "Ranking across countries");

ana({ sec: "bench", inds: ["co2"],
  t: ["الانبعاثات في المجموعة: ثلاث دول بتحمل معظم الوزن", "Emissions in the group: three countries carry most of it"],
  s: ["نصيب كل دولة من انبعاثات الدول الاثنتي عشرة في آخر سنة، وتركيز التوزيع، ونصيب أكبر ثلاث.",
      "Each country's share of the twelve countries' emissions in the latest year, how concentrated the distribution is, and the top-three share."],
  ex: { what: ["بيجمع انبعاثات الدول الاثنتي عشرة، ويطلع نصيب كل دولة، ويحسب تركيز التوزيع، ومجموع نصيب أكبر ثلاث دول.",
               "It adds the twelve countries' emissions, computes each country's share, measures how concentrated the distribution is, and sums the top three shares."],
        ana: ["زي ما تشوف إن نص مصاريف العيلة في بيتين: التركيز بيغيّر شكل أي حل جماعي، لأن التفاوض مع الاتنين أهم من التفاوض مع العشرة.",
              "Like seeing that half a family's spending sits in two households: concentration changes what any collective deal looks like, because two parties matter more than ten."],
        where: ["EIA، سلسلة <code>4008-8</code> لكل دولة، آخر سنة متاحة لكل واحدة.",
               "EIA series <code>4008-8</code> for every country, each country's latest year."],
        why: ["التركيز معناه إن أي هدف إقليمي للانبعاثات بيتحدد فعلياً في عدد صغير من الدول، والباقي بيمثل جزءاً صغيراً من المشكلة.",
              "Concentration means any regional emissions target is effectively decided in a few countries, while the rest are a small part of the problem."] },
  run: function () {
    var rows = [], tot = 0;
    CTC.forEach(function (c) {
      var L = latest("co2", c);
      if (!L || L.v === null) return;
      rows.push({ c: c, y: L.y, v: L.v });
      tot += L.v;
    });
    if (rows.length < 4) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    rows.sort(function (a, b) { return b.v - a.v; });
    rows.forEach(function (r) { r.s = r.v / tot * 100; });
    var h = hhiOf(rows.map(function (r) { return r.v; }));
    var top3 = rows.slice(0, 3).reduce(function (s, r) { return s + r.s; }, 0);
    var eg = rows.filter(function (r) { return r.c === "EGY"; })[0];
    var egRank = rows.indexOf(eg) + 1;
    return {
      html: figs([[t("إجمالي المجموعة", "Group total"), fmt(tot, 0), t("مليون طن", "Mt CO2"), t("مجموع", "sum")],
                  [t("أكبر ثلاث", "Top three"), pct(top3, 1), "", t("محسوب", "computed")],
                  [t("تركيز التوزيع", "Concentration"), fmt(h, 0), t("من 10000", "of 10,000"), "هيرفندال"],
                  [t("السعودية", "Saudi Arabia"), pct(rows[0].s, 1), "", String(rows[0].y)],
                  [t("مصر: الترتيب", "Egypt: rank"), String(egRank) + " · " + pct(eg.s, 1), t("من " + rows.length, "of " + rows.length), String(eg.y)]]) +
        tbl([t("الدولة", "Country"), t("السنة", "Year"), t("مليون طن", "Mt CO2"), t("النصيب", "Share"), t("تراكمي", "Cumulative")],
          (function () { var acc = 0; return rows.map(function (r) { acc += r.s; return [cname(r.c), String(r.y), fmt(r.v, 1), pct(r.s, 1), pct(acc, 1)]; }); })()),
      f: "share = country CO2 ÷ group CO2 × 100\nHHI = Σ(share)² × 10000\ntop three = " + rows.slice(0, 3).map(function (r) { return pct(r.s, 1); }).join(" + ") + " = " + pct(top3, 1),
      as: t("السنوات مختلفة لكل دولة (آخر سنة متاحة)، والانبعاثات من حرق الوقود الأحفوري فقط. النصيب مش نصيب في المسؤولية التاريخية، لأنه سنة واحدة.",
            "The years differ by country (each latest), and emissions cover fossil-fuel combustion only. The share is not a share of historical responsibility, because it is a single year."),
      cn: t("أكبر ثلاث دول (" + rows.slice(0, 3).map(function (r) { return cname(r.c); }).join(" · ") + ") بتحمل " + pct(top3, 1) + " من انبعاثات المجموعة، وتركيز التوزيع " + fmt(h, 0) +
            " من 10000. مصر في المركز " + egRank + " بـ" + pct(eg.s, 1) + "، أي " + fmt(rows[0].v / eg.v, 1) + " مرات أقل من أكبر دولة. أي هدف جماعي لازم يبدأ من التلاتة دول.",
            "The top three (" + rows.slice(0, 3).map(function (r) { return cname(r.c); }).join(" · ") + ") carry " + pct(top3, 1) + " of the group's emissions, and concentration is " + fmt(h, 0) +
            " of 10,000. Egypt ranks " + egRank + " at " + pct(eg.s, 1) + ", which is " + fmt(rows[0].v / eg.v, 1) + " times smaller than the largest. Any collective target has to start with those three.")
    };
  }});

ana({ sec: "bench", inds: ["co2", "tecons"],
  t: ["كثافة الكربون لكل دولة: مين بيطلع كربون أكتر من كل طن طاقة", "Carbon per tonne of energy: who emits most for the same energy"],
  s: ["طن ثاني أكسيد الكربون لكل طن مكافئ مستهلك في آخر سنة مشتركة، والترتيب، والفرق بين الأول والأخير.",
      "Tonnes of CO2 per tonne of oil equivalent consumed in the latest common year, the ranking, and the distance between first and last."],
  ex: { what: ["بيقسم انبعاثات كل دولة على استهلاكها من الطاقة في نفس السنة، ويرتّبهم، ويقيس الفرق بين أعلى وأقل كثافة.",
               "It divides each country's emissions by its energy consumption in the same year, ranks them, and measures the spread between the highest and lowest intensity."],
        ana: ["زي ما تقارن نوعين من الحطب: الاتنين بيدّوا نفس الحرارة، واحد بيرمي دخان أكتر بكتير.",
              "Like comparing two kinds of firewood: both give the same heat, one throws off far more smoke."],
        where: ["EIA، سلسلتا <code>4008-8</code> و<code>44-2</code>، آخر سنة متاحة للاثنتين معاً (2024 في هذا الملف).",
               "EIA series <code>4008-8</code> and <code>44-2</code>, the latest year available for both (2024 in this file)."],
        why: ["الكثافة بتقول إن مشكلة الدولة في كمية الطاقة اللي بتستهلكها ولا في نوعها، والعلاج مختلف تماماً في الحالتين.",
              "Intensity says whether a country's problem is the amount of energy it uses or the kind of energy it uses, and the remedy differs completely."] },
  run: function () {
    var rows = [], y = null;
    CTC.forEach(function (c) {
      var L = latest("tecons", c);
      if (!L) return;
      var co2 = val("co2", c, L.y);
      if (co2 === null) return;
      rows.push({ c: c, y: L.y, v: co2 / L.v, co2: co2, e: L.v });
      if (y === null || L.y > y) y = L.y;
    });
    if (rows.length < 4) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    rows.sort(function (a, b) { return b.v - a.v; });
    var eg = rows.filter(function (r) { return r.c === "EGY"; })[0];
    var med = median(rows.map(function (r) { return r.v; }));
    return {
      html: figs([[t("أعلى كثافة", "Highest"), fmt(rows[0].v, 2) + " · " + cname(rows[0].c), t("طن/طن مكافئ", "t/toe"), String(rows[0].y)],
                  [t("أقل كثافة", "Lowest"), fmt(rows[rows.length - 1].v, 2) + " · " + cname(rows[rows.length - 1].c), t("طن/طن مكافئ", "t/toe"), String(rows[rows.length - 1].y)],
                  [t("وسيط المجموعة", "Median"), fmt(med, 2), t("طن/طن مكافئ", "t/toe"), t("محسوب", "computed")],
                  [t("مصر", "Egypt"), eg ? fmt(eg.v, 2) : "—", t("طن/طن مكافئ", "t/toe"), eg ? String(eg.y) : ""],
                  [t("الفرق أعلى/أقل", "High ÷ low"), fmt(rows[0].v / rows[rows.length - 1].v, 2), t("ضعف", "times"), t("محسوب", "computed")]]) +
        tbl([t("الدولة", "Country"), t("السنة", "Year"), t("انبعاثات (Mt)", "Emissions (Mt)"), t("طاقة (MTOE)", "Energy (MTOE)"), t("الكثافة", "Intensity")],
          rows.map(function (r) { return [cname(r.c), String(r.y), fmt(r.co2, 1), fmt(r.e, 1), fmt(r.v, 2)]; })),
      f: "intensity = CO2 ÷ total energy consumption\n" + rows.slice(0, 3).map(function (r) {
        return cname(r.c) + ": " + fmt(r.co2, 1) + " ÷ " + fmt(r.e, 1) + " = " + fmt(r.v, 2);
      }).join("\n"),
      as: t("الانبعاثات من حرق الوقود الأحفوري فقط، ومش شاملة الزراعة. الطاقة إجمالي استهلاك أولي. الدولة اللي بتصدّر وقوداً بتظهر بكثافة أقل مما لو كانت بتحرقه محلياً.",
            "Emissions cover fossil-fuel combustion only, excluding agriculture. Energy is total primary consumption. A fuel-exporting country shows a lower intensity than if it burned that fuel at home."),
      cn: t("الكثافة بتتراوح بين " + fmt(rows[rows.length - 1].v, 2) + " عند " + cname(rows[rows.length - 1].c) + " و" + fmt(rows[0].v, 2) + " عند " + cname(rows[0].c) +
            "، أي فرق " + fmt(rows[0].v / rows[rows.length - 1].v, 2) + " ضعف. مصر " + (eg ? fmt(eg.v, 2) : "—") + "، " + (eg ? (eg.v > med ? "أعلى" : "أقل") + " من الوسيط بـ" + fmt(Math.abs(eg.v - med), 2) : "—") +
            ". الفرق ده بيقول إن نفس كمية الطاقة بتطلع كربون مختلف حسب المزيج، مش حسب الحجم.",
            "Intensity runs from " + fmt(rows[rows.length - 1].v, 2) + " in " + cname(rows[rows.length - 1].c) + " to " + fmt(rows[0].v, 2) + " in " + cname(rows[0].c) +
            ", a factor of " + fmt(rows[0].v / rows[rows.length - 1].v, 2) + ". Egypt is " + (eg ? fmt(eg.v, 2) : "—") + ", " + (eg ? (eg.v > med ? "above" : "below") + " the median by " + fmt(Math.abs(eg.v - med), 2) : "—") +
            ". The spread means the same amount of energy emits different carbon depending on the mix, not the volume.")
    };
  }});

ana({ sec: "bench", inds: ["oilcons"],
  t: ["ترتيب مصر في استهلاك النفط: المركز ونصيبه", "Egypt's rank in oil consumption: position and share"],
  s: ["ترتيب مصر بين الاثنتي عشرة سنة 2000 وآخر سنة، ونصيبها من استهلاك المجموعة، والمسافة لأقرب دولة فوقها.",
      "Egypt's rank among the twelve in 2000 and in the latest year, its share of group consumption, and the distance to the country just above it."],
  ex: { what: ["بيرتّب الدول حسب استهلاك النفط في سنتين، ويطلع مركز مصر في كل سنة، ونصيبها من المجموع، والفرق عن اللي فوقها.",
               "It ranks the countries by oil consumption in two years, gives Egypt's position in each, its share of the total, and the gap to the country above it."],
        ana: ["زي ما تعرف ترتيب فريق في الدوري مش بس نقاطه: المركز بيقول قد إيه الفرق عن اللي حواليه، والنقاط لوحدها مش بتقول.",
              "Like knowing a team's league position and not just its points: the position shows the distance to the teams around it, which the points alone do not."],
        where: ["EIA، سلسلة <code>5-2</code> لكل دولة، ألف برميل يومياً.",
               "EIA series <code>5-2</code> for every country, thousand barrels a day."],
        why: ["المركز والنصيب بيحددوا وزن مصر في أي اتفاق إقليمي للطاقة، وبيوضحوا إن النمو المحلي ممكن يكون صغير بالنسبة للمجموعة.",
              "Rank and share set Egypt's weight in any regional energy arrangement, and show that local growth can be small relative to the group."] },
  run: function () {
    var L = latest("oilcons", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y1 = L.y, y0 = 2000;
    function table(y) {
      var rows = [];
      CTC.forEach(function (c) { var v = val("oilcons", c, y); if (v !== null) rows.push({ c: c, v: v }); });
      rows.sort(function (a, b) { return b.v - a.v; });
      rows.forEach(function (r, i) { r.rank = i + 1; });
      return rows;
    }
    var t1 = table(y1), t0 = table(y0);
    var e1 = t1.filter(function (r) { return r.c === "EGY"; })[0], e0 = t0.filter(function (r) { return r.c === "EGY"; })[0];
    var tot1 = t1.reduce(function (s, r) { return s + r.v; }, 0);
    var above = e1.rank > 1 ? t1[e1.rank - 2] : null;
    var rows = t1.map(function (r) {
      var prev = t0.filter(function (x) { return x.c === r.c; })[0];
      return [String(r.rank), cname(r.c), fmt(r.v, 1), pct(r.v / tot1 * 100, 1), prev ? String(prev.rank) : "—"];
    });
    return {
      html: figs([[t("ترتيب مصر " + y0, "Egypt rank " + y0), e0 ? String(e0.rank) : "—", t("من " + t0.length, "of " + t0.length), String(y0)],
                  [t("ترتيب مصر " + y1, "Egypt rank " + y1), String(e1.rank), t("من " + t1.length, "of " + t1.length), String(y1)],
                  [t("نصيب مصر", "Egypt's share"), pct(e1.v / tot1 * 100, 1), "", t("محسوب", "computed")],
                  [t("اللي فوق مصر", "Country above"), above ? cname(above.c) + " · " + fmt(above.v, 1) : "—", t("ألف ب/ي", "kb/d"), String(y1)],
                  [t("الفرق عنه", "Gap to it"), above ? fmt(above.v - e1.v, 1) : "—", t("ألف ب/ي", "kb/d"), t("محسوب", "computed")],
                  [t("استهلاك مصر", "Egypt consumption"), fmt(e1.v, 1), t("ألف ب/ي", "kb/d"), "5-2 · " + y1]]) +
        tbl([t("الترتيب", "Rank"), t("الدولة", "Country"), t("ألف ب/ي " + y1, "kb/d " + y1), t("النصيب", "Share"), t("الترتيب " + y0, "Rank " + y0)], rows),
      f: "rank = position after sorting consumption descending, latest year\nEgypt: " + fmt(e1.v, 1) + " ÷ " + fmt(tot1, 1) + " = " + pct(e1.v / tot1 * 100, 1) + " of the group",
      as: t("الترتيب محسوب على الدول الاثنتي عشرة في هذا الملف فقط، مش على العالم. سنة 2000 للدول اللي عندها رقم في السنة دي.",
            "The rank is computed within this file's twelve countries only, not worldwide. The year 2000 is used for countries that have a value in that year."),
      cn: t("مصر في المركز " + e1.rank + " من " + t1.length + " باستهلاك " + fmt(e1.v, 1) + " ألف برميل يومياً سنة " + y1 + "، أي " + pct(e1.v / tot1 * 100, 1) + " من المجموعة، وكانت في المركز " + (e0 ? e0.rank : "—") + " سنة " + y0 +
            ". الفرق عن " + (above ? cname(above.c) : "—") + " اللي فوقها " + (above ? fmt(above.v - e1.v, 1) : "—") + " ألف برميل يومياً، يعني المركز قريب والمسافة صغيرة.",
            "Egypt ranks " + e1.rank + " of " + t1.length + " with " + fmt(e1.v, 1) + " kb/d in " + y1 + ", which is " + pct(e1.v / tot1 * 100, 1) + " of the group; it was " + (e0 ? e0.rank : "—") + " in " + y0 +
            ". The gap to " + (above ? cname(above.c) : "—") + " above it is " + (above ? fmt(above.v - e1.v, 1) : "—") + " kb/d, so the position is close and the distance small.")
    };
  }});

ana({ sec: "bench", inds: ["gasprod"],
  t: ["إنتاج الغاز: تركيز شديد في ثلاث دول", "Gas production: heavily concentrated in three countries"],
  s: ["نصيب كل دولة من إنتاج الغاز في المجموعة، وتركيز التوزيع، ومكان مصر بعد نزول إنتاجها.",
      "Each country's share of the group's gas production, how concentrated it is, and where Egypt sits after its decline."],
  ex: { what: ["بيجمع إنتاج الغاز لكل الدول، ويطلع نصيب كل واحدة، ويحسب التركيز، وترتيب مصر.",
               "It adds gas production across countries, computes each share, measures concentration, and ranks Egypt."],
        ana: ["زي ما تلاقي معظم محصول قرية جاي من أرضين: الباقي مش مهم للكمية، لكنه مهم للاستقرار وقت الأزمة.",
              "Like finding most of a village's harvest comes from two fields: the rest does not matter for volume but matters for resilience in a bad year."],
        where: ["EIA، سلسلة <code>26-1</code> لكل دولة، مليار متر مكعب، آخر سنة متاحة لكل واحدة.",
               "EIA series <code>26-1</code> for every country, billion cubic metres, each country's latest year."],
        why: ["التركيز في الإنتاج معناه إن سعر الغاز الإقليمي بيتحدد بعدد صغير من المنتجين، وأي تغير عندهم بيوصل لكل مستورد.",
              "Concentration in production means the regional gas price is set by a few producers, and a change in any of them reaches every importer."] },
  run: function () {
    var rows = [], tot = 0;
    CTC.forEach(function (c) {
      var L = latest("gasprod", c);
      if (!L || !L.v) return;
      rows.push({ c: c, y: L.y, v: L.v });
      tot += L.v;
    });
    if (rows.length < 4) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    rows.sort(function (a, b) { return b.v - a.v; });
    rows.forEach(function (r) { r.s = r.v / tot * 100; });
    var h = hhiOf(rows.map(function (r) { return r.v; }));
    var eg = rows.filter(function (r) { return r.c === "EGY"; })[0];
    var top3 = rows.slice(0, 3).reduce(function (s, r) { return s + r.s; }, 0);
    return {
      html: figs([[t("إجمالي المجموعة", "Group total"), fmt(tot, 1), "BCM", t("مجموع", "sum")],
                  [t("أكبر ثلاث", "Top three"), pct(top3, 1), "", t("محسوب", "computed")],
                  [t("تركيز التوزيع", "Concentration"), fmt(h, 0), t("من 10000", "of 10,000"), "هيرفندال"],
                  [t("مصر: الترتيب", "Egypt: rank"), String(rows.indexOf(eg) + 1) + " · " + pct(eg.s, 1), t("من " + rows.length, "of " + rows.length), String(eg.y)],
                  [t("نصيب أكبر منتج", "Largest producer"), pct(rows[0].s, 1) + " · " + cname(rows[0].c), "", String(rows[0].y)]]) +
        tbl([t("الدولة", "Country"), t("السنة", "Year"), t("إنتاج BCM", "Production BCM"), t("النصيب", "Share")],
          rows.map(function (r) { return [cname(r.c), String(r.y), fmt(r.v, 1), pct(r.s, 1)]; })),
      f: "share = country production ÷ group production × 100\nHHI = Σ(share)² × 10000\n" + cname(rows[0].c) + ": " + fmt(rows[0].v, 1) + " ÷ " + fmt(tot, 1) + " = " + pct(rows[0].s, 1),
      as: t("السنوات مختلفة لكل دولة. الإنتاج هنا جاف (dry gas) ومش شامل الغاز المحروق في الحقول.",
            "Years differ by country. Production here is dry gas and excludes gas flared in the fields."),
      cn: t("أكبر ثلاث دول بتنتج " + pct(top3, 1) + " من غاز المجموعة، وتركيز التوزيع " + fmt(h, 0) + " من 10000. مصر في المركز " + (rows.indexOf(eg) + 1) +
            " بـ" + pct(eg.s, 1) + " من الإنتاج. التركيز ده معناه إن سوق الغاز الإقليمي بيتحدد عدده قليل، وأي تغير في أكبر منتج بيوصل لكل مستورد.",
            "The top three produce " + pct(top3, 1) + " of the group's gas, and concentration is " + fmt(h, 0) + " of 10,000. Egypt ranks " + (rows.indexOf(eg) + 1) +
            " with " + pct(eg.s, 1) + " of production. That concentration means the regional gas market is set by few players, and a change in the largest producer reaches every importer.")
    };
  }});

ana({ sec: "bench", inds: ["eleccons"],
  t: ["استهلاك الكهرباء: مصر مقابل المجموعة", "Electricity consumption: Egypt against the group"],
  s: ["استهلاك الكهرباء لكل دولة في آخر سنة، وترتيب مصر، ونموها من 2010 مقارنةً بنمو المجموعة.",
      "Electricity consumption per country in the latest year, Egypt's rank, and its growth since 2010 against the group's."],
  ex: { what: ["بيجمع استهلاك الكهرباء للمجموعة، ويطلع ترتيب مصر ونصيبها، ويقارن معدل نموها بمعدل نمو المجموعة من 2010.",
               "It adds the group's electricity consumption, gives Egypt's rank and share, and compares its growth rate since 2010 with the group's."],
        ana: ["زي ما تقارن نمو فاتورة الكهرباء عندك بنمو فاتورة الشارع كله: لو بيوتك بتكبر أسرع، نصيبك من الشبكة بيكبر ولو الفاتورة الكلية ثابتة.",
              "Like comparing the growth of your electricity bill with the street's: if your household grows faster, your share of the grid rises even if the total bill is flat."],
        where: ["EIA، سلسلة <code>2-2</code> لكل دولة، مليار كيلوواط ساعة.",
               "EIA series <code>2-2</code> for every country, billion kWh."],
        why: ["لو نمو مصر أسرع من نمو المجموعة، الضغط على الشبكة والوقود هيزيد بنسبة أكبر، والاستثمار المطلوب مش هيبقى بنفس نسبة الجيران.",
              "If Egypt grows faster than the group, pressure on the grid and fuel rises proportionally more, and the investment needed will not match the neighbours' rate."] },
  run: function () {
    var L = latest("eleccons", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y1 = L.y, y0 = 2010;
    var rows = [], tot1 = 0, tot0 = 0;
    CTC.forEach(function (c) {
      var a = val("eleccons", c, y0), b = val("eleccons", c, y1);
      if (b === null) return;
      rows.push({ c: c, a: a, b: b });
      tot1 += b;
      if (a !== null) tot0 += a;
    });
    rows.sort(function (x, y) { return y.b - x.b; });
    var eg = rows.filter(function (r) { return r.c === "EGY"; })[0];
    var gE = eg.a ? Math.pow(eg.b / eg.a, 1 / (y1 - y0)) - 1 : null;
    var gG = tot0 ? Math.pow(tot1 / tot0, 1 / (y1 - y0)) - 1 : null;
    return {
      html: figs([[t("مصر " + y1, "Egypt " + y1), fmt(eg.b, 1), "TWh", "2-2 · " + y1],
                  [t("ترتيب مصر", "Egypt rank"), String(rows.indexOf(eg) + 1), t("من " + rows.length, "of " + rows.length), String(y1)],
                  [t("نصيب مصر", "Egypt's share"), pct(eg.b / tot1 * 100, 1), "", t("محسوب", "computed")],
                  [t("نمو مصر سنوياً", "Egypt per year"), gE === null ? "—" : sgn(gE * 100, 2) + "%", "", y0 + "→" + y1],
                  [t("نمو المجموعة سنوياً", "Group per year"), gG === null ? "—" : sgn(gG * 100, 2) + "%", "", y0 + "→" + y1]]) +
        tbl([t("الدولة", "Country"), t("TWh " + y0, "TWh " + y0), t("TWh " + y1, "TWh " + y1), t("النصيب " + y1, "Share " + y1)],
          rows.map(function (r) { return [cname(r.c), fmt(r.a, 1), fmt(r.b, 1), pct(r.b / tot1 * 100, 1)]; })),
      f: "growth = (V(" + y1 + ") ÷ V(" + y0 + "))^(1/" + (y1 - y0) + ") − 1\nEgypt: (" + fmt(eg.b, 1) + " ÷ " + fmt(eg.a, 1) + ")^(1/" + (y1 - y0) + ") − 1 = " + (gE === null ? "—" : (gE * 100).toFixed(2) + "%"),
      as: t("الاستهلاك الصافي مش التوليد، فمش شامل الفاقد. الدول اللي مالهاش رقم في 2010 بتدخل في مجموع آخر سنة بس.",
            "This is net consumption, not generation, so losses are excluded. Countries without a 2010 value count only in the latest-year total."),
      cn: t("مصر " + (rows.indexOf(eg) + 1) + " في استهلاك الكهرباء بـ" + fmt(eg.b, 1) + " تيراواط ساعة و" + pct(eg.b / tot1 * 100, 1) + " من المجموعة. نموها " +
            (gE === null ? "—" : sgn(gE * 100, 2) + "% سنوياً") + " مقابل " + (gG === null ? "—" : sgn(gG * 100, 2) + "% للمجموعة، أي " +
            (gE !== null && gG !== null ? sgn((gE - gG) * 100, 2) + " نقطة" : "—")) + ". الفرق ده هو اللي بيحدد حجم الاستثمار المطلوب في الشبكة.",
            "Egypt ranks " + (rows.indexOf(eg) + 1) + " in electricity consumption with " + fmt(eg.b, 1) + " TWh and " + pct(eg.b / tot1 * 100, 1) + " of the group. Its growth is " +
            (gE === null ? "—" : sgn(gE * 100, 2) + "% a year") + " against " + (gG === null ? "—" : sgn(gG * 100, 2) + "% for the group, a difference of " +
            (gE !== null && gG !== null ? sgn((gE - gG) * 100, 2) + " points" : "—")) + ". That difference sets the size of the investment the grid needs.")
    };
  }});

ana({ sec: "bench", inds: ["coalres", "coalprod"],
  t: ["احتياطيات الفحم: مين بيملكها وكام سنة تكفي", "Coal reserves: who holds them and how many years they last"],
  s: ["نصيب كل دولة من احتياطيات الفحم، وسنوات الإنتاج المتبقية بقسمة الاحتياطي على الإنتاج السنوي.",
      "Each country's share of coal reserves, and the years of production left by dividing reserves by annual output."],
  ex: { what: ["بيجمع احتياطيات الفحم لكل الدول، ويطلع نصيب كل واحدة، ويقسم احتياطي كل دولة على إنتاجها السنوي عشان يطلع عدد السنين.",
               "It adds coal reserves across countries, computes each share, and divides each country's reserves by its annual output to get a number of years."],
        ana: ["زي ما تقيس كام شهر تكفي مدخراتك بمعدل مصروفك الحالي: الرقم مش عن المستقبل، هو عن المعدل الحالي بس.",
              "Like working out how many months your savings last at your current spending: the figure is not about the future, only about the current rate."],
        where: ["EIA، سلسلتا <code>7-6</code> (احتياطي، مليون طن قصير) و<code>7-1</code> (إنتاج، ألف طن قصير)، آخر سنة متاحة.",
               "EIA series <code>7-6</code> (reserves, million short tons) and <code>7-1</code> (production, thousand short tons), latest available year."],
        why: ["سنوات الاحتياطي هي الرقم اللي بيتقال في النقاش عن التحول الطاقي: بيقول إمتى الفحم هيخلص لو المعدل ما اتغيرش، ومش بيقول إمتى هيتم الاستغناء عنه.",
              "Reserve years is the figure quoted in energy-transition arguments: it says when coal runs out at an unchanged rate, not when it will be abandoned."] },
  run: function () {
    var rows = [], tot = 0;
    CTC.forEach(function (c) {
      var L = latest("coalres", c);
      if (!L || !L.v) return;
      var p = latest("coalprod", c);
      var prod = p && p.v ? p.v : null;
      var yrs = prod ? (L.v * 1000) / prod : null;
      rows.push({ c: c, y: L.y, r: L.v, prod: prod, yrs: yrs });
      tot += L.v;
    });
    if (rows.length < 3) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    rows.sort(function (a, b) { return b.r - a.r; });
    var zaf = rows.filter(function (r) { return r.c === "ZAF"; })[0];
    var withProd = rows.filter(function (r) { return r.yrs !== null; });
    return {
      html: figs([[t("إجمالي الاحتياطي", "Total reserves"), fmt(tot, 0), "MST", t("مجموع", "sum")],
                  [t("نصيب جنوب أفريقيا", "South Africa's share"), zaf ? pct(zaf.r / tot * 100, 1) : "—", "", zaf ? String(zaf.y) : ""],
                  [t("سنوات إنتاجها", "Its years of output"), zaf && zaf.yrs ? fmt(zaf.yrs, 0) : "—", t("سنة", "years"), zaf ? String(zaf.y) : ""],
                  [t("دول عندها احتياطي وإنتاج", "Countries with both"), String(withProd.length), t("من " + rows.length, "of " + rows.length), t("محسوب", "computed")],
                  [t("دول احتياطي بلا إنتاج", "Reserves, no output"), String(rows.filter(function (r) { return !r.prod; }).length), "", t("محسوب", "computed")]]) +
        tbl([t("الدولة", "Country"), t("السنة", "Year"), t("احتياطي MST", "Reserves MST"), t("إنتاج ألف طن", "Output kt"), t("سنوات", "Years")],
          rows.map(function (r) { return [cname(r.c), String(r.y), fmt(r.r, 1), r.prod === null ? "—" : fmt(r.prod, 0), r.yrs === null ? "—" : fmt(r.yrs, 0)]; })),
      f: "years = reserves (MST × 1000) ÷ annual production (thousand short tons)\n" + (zaf ? cname(zaf.c) + ": " + fmt(zaf.r * 1000, 0) + " ÷ " + fmt(zaf.prod, 0) + " = " + fmt(zaf.yrs, 0) + " years" : ""),
      as: t("الاحتياطي رقم منشور ومتغيّر بمراجعات المحاسبة، ومش قياس جيولوجي كامل. سنوات الإنتاج بتفترض إن الإنتاج ثابت، وده افتراض قوي جداً.",
            "Reserves are a published figure subject to accounting revisions, not a full geological measure. Years of output assume constant production, which is a strong assumption."),
      cn: t("جنوب أفريقيا بتملك " + (zaf ? pct(zaf.r / tot * 100, 1) : "—") + " من احتياطي الفحم في المجموعة، واحتياطيها يكفي " + (zaf && zaf.yrs ? fmt(zaf.yrs, 0) : "—") +
            " سنة بمعدل إنتاج " + (zaf ? zaf.y : "") + ". الرقم ده بيتحرك مع مراجعات الاحتياطي أكتر من تحركه مع الإنتاج، فأي قراءة له لازم تربطه بسنة الاحتياطي.",
            "South Africa holds " + (zaf ? pct(zaf.r / tot * 100, 1) : "—") + " of the group's coal reserves, and its reserves last " + (zaf && zaf.yrs ? fmt(zaf.yrs, 0) : "—") +
            " years at its " + (zaf ? zaf.y : "") + " output rate. That number moves with reserve revisions more than with output, so any reading of it must be tied to the reserve year.")
    };
  }});

ana({ sec: "bench", inds: ["tecons", "teprod"],
  t: ["نمو استهلاك الطاقة: مصر مقابل المجموعة", "Growth in energy consumption: Egypt against the group"],
  s: ["نمو إجمالي استهلاك الطاقة لكل دولة من 2000 لآخر سنة، وترتيب مصر، والفرق عن متوسط المجموعة.",
      "Total energy consumption growth per country from 2000 to the latest year, Egypt's rank, and the gap to the group average."],
  ex: { what: ["بيحسب معدل النمو السنوي المركّب لكل دولة بين 2000 وآخر سنة، ويرتّبهم، ويقارن مصر بالمتوسط.",
               "It computes each country's compound annual growth between 2000 and the latest year, ranks them, and compares Egypt with the average."],
        ana: ["زي ما تقارن سرعة نمو مصروف بيتك بسرعة نمو مصاريف الشارع: مش المهم رقمك، المهم رقمك بالنسبة لللي حواليك.",
              "Like comparing the growth of your household spending with the street's: your number matters less than your number relative to those around you."],
        where: ["EIA، سلسلة <code>44-2</code> لكل دولة، مليون طن مكافئ.",
               "EIA series <code>44-2</code> for every country, million tonnes of oil equivalent."],
        why: ["الفرق في النمو بيحدد حجم الضغط على الوقود والاستيراد في العشر سنين الجاية، وبيقول مين هيحتاج بنية تحتية أكتر.",
              "The growth gap sets the pressure on fuel and imports over the next decade, and says who will need more infrastructure."] },
  run: function () {
    var y0 = 2000, rows = [];
    CTC.forEach(function (c) {
      var L = latest("tecons", c);
      if (!L) return;
      var g = grow("tecons", c, y0, L.y);
      if (g === null) return;
      rows.push({ c: c, y: L.y, g: g, v0: val("tecons", c, y0), v1: L.v });
    });
    if (rows.length < 4) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    rows.sort(function (a, b) { return b.g - a.g; });
    var eg = rows.filter(function (r) { return r.c === "EGY"; })[0];
    var avg = mean(rows.map(function (r) { return r.g; }));
    return {
      html: figs([[t("نمو مصر", "Egypt's growth"), eg ? sgn(eg.g * 100, 2) + "%" : "—", t("سنوي", "per year"), eg ? "2000→" + eg.y : ""],
                  [t("متوسط المجموعة", "Group average"), sgn(avg * 100, 2) + "%", t("سنوي", "per year"), t("محسوب", "computed")],
                  [t("الفرق عن المتوسط", "Gap to average"), eg ? sgn((eg.g - avg) * 100, 2) : "—", t("نقطة", "points"), t("محسوب", "computed")],
                  [t("ترتيب مصر", "Egypt's rank"), eg ? String(rows.indexOf(eg) + 1) : "—", t("من " + rows.length, "of " + rows.length), t("محسوب", "computed")],
                  [t("أسرع نمو", "Fastest growth"), sgn(rows[0].g * 100, 2) + " · " + cname(rows[0].c), "", String(rows[0].y)]]) +
        tbl([t("الدولة", "Country"), t("MTOE 2000", "MTOE 2000"), t("MTOE آخر سنة", "MTOE latest"), t("النمو السنوي", "Per year")],
          rows.map(function (r) { return [cname(r.c), fmt(r.v0, 1), fmt(r.v1, 1), sgn(r.g * 100, 2) + "%"]; })),
      f: "growth = (V(latest) ÷ V(2000))^(1/(latest − 2000)) − 1\n" + (eg ? cname(eg.c) + ": (" + fmt(eg.v1, 1) + " ÷ " + fmt(eg.v0, 1) + ")^(1/" + (eg.y - 2000) + ") − 1 = " + (eg.g * 100).toFixed(2) + "%" : ""),
      as: t("الاستهلاك الكلي بالطن المكافئ، وسلاسل الطاقة الكلية بتنتهي 2024 في هذا الملف، فآخر سنة مش واحدة لكل الدول. المتوسط غير موزون بعدد السكان.",
            "Total consumption in oil equivalent; the total-energy series end in 2024 in this file, so the latest year differs by country. The average is unweighted by population."),
      cn: t("نمو استهلاك الطاقة في مصر " + (eg ? sgn(eg.g * 100, 2) + "% سنوياً" : "—") + " من 2000، ومتوسط المجموعة " + sgn(avg * 100, 2) + "%، أي فرق " +
            (eg ? sgn((eg.g - avg) * 100, 2) + " نقطة" : "—") + ". ترتيب مصر " + (eg ? rows.indexOf(eg) + 1 : "—") + " من " + rows.length +
            "، والنمو الأسرع عند " + cname(rows[0].c) + " بـ" + sgn(rows[0].g * 100, 2) + "%.",
            "Egypt's energy consumption grew " + (eg ? sgn(eg.g * 100, 2) + "% a year" : "—") + " from 2000, against a group average of " + sgn(avg * 100, 2) + "%, a gap of " +
            (eg ? sgn((eg.g - avg) * 100, 2) + " points" : "—") + ". Egypt ranks " + (eg ? rows.indexOf(eg) + 1 : "—") + " of " + rows.length +
            ", and the fastest growth is " + cname(rows[0].c) + " at " + sgn(rows[0].g * 100, 2) + "%.")
    };
  }});

ana({ sec: "bench", inds: ["oilprod", "oilcons", "gasprod", "gascons", "gen", "co2", "tecons", "eleccons"],
  t: ["إيه اللي اتغير أكتر في مصر من 2000؟", "What changed most in Egypt since 2000?"],
  s: ["ترتيب المؤشرات حسب نسبة تغيرها من 2000 لآخر سنة، عشان يبان أي حاجة اتحركت فعلاً وأي حاجة شبه ثابتة.",
      "Indicators ranked by how much they changed from 2000 to the latest year, so it is clear what actually moved and what barely did."],
  ex: { what: ["بيحسب نسبة التغير في مجموعة مؤشرات من 2000 لآخر سنة، ويرتّبهم من الأكبر للأصغر، ويطلع أكتر واحد وأقل واحد تغيراً.",
               "It computes the percentage change of a set of indicators from 2000 to the latest year, ranks them from largest to smallest, and names the biggest and smallest movers."],
        ana: ["زي ما تبص على صورة قديمة وصورة جديدة لنفس الشارع: الأول تغير حجم المباني، وبعدين نوع المحلات، وبعدين لون الدهان — والترتيب هو اللي يهم.",
              "Like comparing an old and a new photo of the same street: first the buildings changed size, then the shops changed type, then the paint changed colour — the order is what matters."],
        where: ["EIA، مؤشرات متعددة لمصر (إنتاج واستهلاك النفط والغاز، التوليد، الانبعاثات، الطاقة الكلية، الكهرباء).",
               "EIA, several indicators for Egypt (oil and gas production and consumption, generation, emissions, total energy, electricity)."],
        why: ["الترتيب ده بيقول فين التغيير الحقيقي في البلد، وبيوجّه أي تحليل بعد كده للمكان الصح بدل ما يتوزّع على كل حاجة.",
              "This ranking shows where the real change in the country is, and points later analysis at the right place instead of spreading it over everything."] },
  run: function () {
    var y0 = 2000, picks = ["oilprod", "oilcons", "gasprod", "gascons", "gen", "eleccons", "tecons", "co2"];
    var rows = [];
    picks.forEach(function (k) {
      var L = latest(k, "EGY"), a = val(k, "EGY", y0);
      if (!L || a === null || !a) return;
      rows.push({ k: k, a: a, b: L.v, y: L.y, g: (L.v - a) / Math.abs(a) * 100, cagr: grow(k, "EGY", y0, L.y) });
    });
    if (rows.length < 4) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    rows.sort(function (x, y) { return y.g - x.g; });
    return {
      html: figs([[t("أكبر تغير", "Biggest change"), sgn(rows[0].g, 1) + "%", "", iname(rows[0].k)],
                  [t("أقل تغير", "Smallest change"), sgn(rows[rows.length - 1].g, 1) + "%", "", iname(rows[rows.length - 1].k)],
                  [t("مؤشرات زادت", "Indicators up"), String(rows.filter(function (r) { return r.g > 0; }).length), t("من " + rows.length, "of " + rows.length), t("محسوب", "computed")],
                  [t("مؤشرات نزلت", "Indicators down"), String(rows.filter(function (r) { return r.g < 0; }).length), t("من " + rows.length, "of " + rows.length), t("محسوب", "computed")],
                  [t("مدى التغير", "Spread"), fmt(rows[0].g - rows[rows.length - 1].g, 1) + " " + t("نقطة", "points"), "", t("محسوب", "computed")]]) +
        tbl([t("المؤشر", "Indicator"), t("2000", "2000"), t("آخر سنة", "Latest"), t("السنة", "Year"), t("التغير", "Change"), t("سنوي", "Per year")],
          rows.map(function (r) { return [iname(r.k), fmt(r.a, 1), fmt(r.b, 1), String(r.y), sgn(r.g, 1) + "%", r.cagr === null ? "—" : sgn(r.cagr * 100, 2) + "%"]; })),
      f: "change = (V(latest) − V(2000)) ÷ |V(2000)| × 100\n" + iname(rows[0].k) + ": (" + fmt(rows[0].b, 1) + " − " + fmt(rows[0].a, 1) + ") ÷ " + fmt(rows[0].a, 1) + " = " + sgn(rows[0].g, 1) + "%",
      as: t("المؤشرات بوحدات مختلفة، فالمقارنة في نسبة التغير بس، مش في الحجم. بعض السلاسل بتنتهي 2024 وبعضها 2025، والفرق مكتوب في عمود السنة.",
            "The indicators are in different units, so only the percentage change is comparable, not the size. Some series end in 2024 and some in 2025, and the year column shows which."),
      cn: t("أكبر تغير في مصر بين 2000 وآخر سنة هو " + iname(rows[0].k) + " (" + sgn(rows[0].g, 1) + "%)، وأقل تغير " + iname(rows[rows.length - 1].k) + " (" + sgn(rows[rows.length - 1].g, 1) + "%). " +
            rows.filter(function (r) { return r.g > 0; }).length + " مؤشر من " + rows.length + " زاد، والمدى بينهم " + fmt(rows[0].g - rows[rows.length - 1].g, 1) + " نقطة. " +
            "التغير الأكبر مش بالضرورة الأهم — لكنه بيقول فين اتحرك البلد فعلاً.",
            "The biggest change in Egypt between 2000 and the latest year is " + iname(rows[0].k) + " (" + sgn(rows[0].g, 1) + "%), and the smallest is " + iname(rows[rows.length - 1].k) + " (" + sgn(rows[rows.length - 1].g, 1) + "%). " +
            rows.filter(function (r) { return r.g > 0; }).length + " of " + rows.length + " indicators rose, and the spread between them is " + fmt(rows[0].g - rows[rows.length - 1].g, 1) + " points. " +
            "The largest change is not necessarily the most important, but it shows where the country actually moved.")
    };
  }});
