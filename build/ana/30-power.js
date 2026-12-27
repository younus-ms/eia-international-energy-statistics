/* ============================================================================
   Section 3 — Electricity and renewables
   ========================================================================== */
sec("power", "الكهرباء والمتجددة", "Electricity and renewables");

ana({ sec: "power", inds: ["gen"],
  t: ["توليد الكهرباء في مصر: من كام لكام", "Egypt's electricity generation: from where to where"],
  s: ["أول رقم وآخر رقم، وكم ضعف زاد التوليد، ومدة التضاعف المحسوبة.", "The first and last values, how many times generation grew, and the computed doubling time."],
  ex: { what: ["بيقارن أول رقم توليد بآخر رقم، ويطلع كم ضعف زاد، ويحسب مدة التضاعف من المعدل المركّب.",
               "It compares the first and last generation values, computes the multiple, and derives the doubling time from the compound rate."],
        ana: ["زي ما تحسب كل كام سنة بيتضاعف عدد سكان حي: الرقم بيوصف السرعة في جملة واحدة.",
              "Like working out how often a neighbourhood's population doubles: the figure describes the speed in one sentence."],
        where: ["EIA، سلسلة <code>2-12</code> لمصر، مليار كيلوواط·ساعة، 1980–2025.", "EIA series <code>2-12</code> for Egypt, billion kWh, 1980–2025."],
        why: ["الكهرباء أسرع شكل طاقة نمواً، والتضاعف بيقول كم مرة هتحتاج شبكة ومحطات جديدة في جيل واحد.",
              "Electricity is the fastest-growing form of energy, and the multiple says how many times a new grid and new plants were needed in one generation."] },
  run: function () {
    var c = chg("gen", "EGY", 0, 9999);
    if (!c.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var dbl = c.cagr && c.cagr > 0 ? Math.log(2) / Math.log(1 + c.cagr) : null;
    return {
      html: figs([[t("في " + c.y0, "In " + c.y0), fmt(c.a, 1), t("ت.ك.و.س", "TWh"), "2-12 · " + c.y0],
                  [t("في " + c.y1, "In " + c.y1), fmt(c.b, 1), t("ت.ك.و.س", "TWh"), "2-12 · " + c.y1],
                  [t("كم ضعف", "Multiple"), "×" + fmt(c.b / c.a, 1), "", t("محسوب", "computed")],
                  [t("مدة التضاعف", "Doubling time"), dbl ? fmt(dbl, 1) : "—", t("سنة", "years"), t("من المعدل المركّب", "from the compound rate")]]),
      f: "multiple = V(" + c.y1 + ") ÷ V(" + c.y0 + ") = " + (c.b / c.a).toFixed(2) + "\nrate = " + (c.cagr * 100).toFixed(3) + "% per year\ndoubling = ln 2 ÷ ln(1 + r) = " + (dbl ? dbl.toFixed(1) : "—") + " years",
      as: t("مدة التضاعف محسوبة من المعدل المركّب الكلي، ومش وعد إن التوليد هيتضاعف فعلاً بنفس السرعة.",
            "The doubling time is derived from the overall compound rate; it is not a promise that generation will keep doubling at that speed."),
      cn: t("توليد الكهرباء في مصر زاد من " + fmt(c.a, 1) + " إلى " + fmt(c.b, 1) + " مليار كيلوواط·ساعة بين " + c.y0 + " و" + c.y1 +
            " (" + fmt(c.b / c.a, 1) + " ضعف)، بمعدل " + sgn(c.cagr * 100, 2) + "% في السنة" + (dbl ? "، أي تضاعف كل " + fmt(dbl, 1) + " سنة بالمتوسط" : "") + ".",
            "Egypt's generation rose from " + fmt(c.a, 1) + " to " + fmt(c.b, 1) + " billion kWh between " + c.y0 + " and " + c.y1 +
            " (" + fmt(c.b / c.a, 1) + " times), " + sgn(c.cagr * 100, 2) + "% a year" + (dbl ? ", a doubling every " + fmt(dbl, 1) + " years on average" : "") + ".")
    };
  }});

ana({ sec: "power", inds: ["gen", "cap"],
  t: ["القدرة والتوليد: هل المحطات مشغولة؟", "Capacity and output: are the plants busy?"],
  s: ["نسبة التوليد إلى أقصى ما يمكن توليده من القدرة في السنة (معامل الحمل)، في 2000 وآخر سنة.", "Generation as a share of what the installed capacity could produce in a year (capacity factor), in 2000 and the latest year."],
  ex: { what: ["بيحسب أقصى توليد ممكن = القدرة × 8760 ساعة، ويقسم التوليد الفعلي عليه، ويقارن سنتين.",
               "It computes the maximum possible output (capacity × 8,760 hours), divides actual generation by it, and compares two years."],
        ana: ["زي ما تقارن مسافة العربية في السنة بأقصى مسافة لو مشيت بأعلى سرعة طول السنة: النسبة بتقول قد إيه العربية مستغلة.",
              "Like comparing a car's annual distance with the maximum if it drove at top speed all year: the share says how well the car is used."],
        where: ["EIA، السلسلتان <code>2-12</code> و<code>2-7</code> لمصر، نفس السنة.", "EIA series <code>2-12</code> and <code>2-7</code> for Egypt, same year."],
        why: ["النسبة المنخفضة معناها قدرة مبنية مش مستغلة، والنسبة العالية معناها شبكة مشغولة ومحتاجة إضافة.",
              "A low share means built capacity is underused; a high share means the fleet is busy and needs additions."] },
  run: function () {
    var L = latest("gen", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    function cf(y) {
      var g = val("gen", "EGY", y), cp = val("cap", "EGY", y);
      if (!g || !cp) return null;
      return g / (cp * 8.76);  /* TWh / (GW × 8760 h) = fraction */
    }
    var a = cf(2000), b = cf(L.y);
    if (a === null || b === null) return { html: note(t("بيانات القدرة غير متاحة لسنة المقارنة.", "Capacity data are missing for the comparison year.")) };
    return {
      html: figs([[t("القدرة " + L.y, "Capacity " + L.y), fmt(val("cap", "EGY", L.y), 2), t("جيجاواط", "GW"), "2-7 · " + L.y],
                  [t("التوليد " + L.y, "Generation " + L.y), fmt(L.v, 1), t("ت.ك.و.س", "TWh"), "2-12 · " + L.y],
                  [t("معامل الحمل " + L.y, "Capacity factor " + L.y), pct(b * 100, 1), "", t("محسوب", "computed")],
                  [t("معامل الحمل 2000", "Capacity factor 2000"), pct(a * 100, 1), "", t("محسوب", "computed")]]),
      f: "capacity factor(y) = generation_TWh(y) ÷ (capacity_GW(y) × 8.76)\n" + L.y + ": " + fmt(L.v, 1) + " ÷ (" + fmt(val("cap", "EGY", L.y), 2) + " × 8.76) = " + (b * 100).toFixed(1) + "%",
      as: t("المعادلة بتفترض إن كل القدرة متاحة طول السنة. المحطات بتتوقف للصيانة، والشمس والرياح مش بتشتغل 24 ساعة، فالمعامل الحقيقي أقل من المحسوب.",
            "The formula assumes all capacity is available all year. Plants stop for maintenance and solar and wind do not run 24 hours, so the true factor is below the computed one."),
      cn: t("معامل الحمل المحسوب لمصر " + pct(b * 100, 1) + " في " + L.y + " مقابل " + pct(a * 100, 1) + " في 2000، " +
            (b > a ? "أي إن المحطات بقت مشغولة أكتر" : "أي إن المحطات بقت مشغولة أقل") + " بالنسبة للقدرة المركّبة.",
            "Egypt's computed capacity factor is " + pct(b * 100, 1) + " in " + L.y + " against " + pct(a * 100, 1) + " in 2000, so plants are " +
            (b > a ? "busier" : "less busy") + " relative to installed capacity.")
    };
  }});

ana({ sec: "power", inds: ["genren", "gen"],
  t: ["حصة المتجددة من التوليد", "The renewable share of generation"],
  s: ["توليد المتجددة مقسوماً على إجمالي التوليد في 2000 و2010 وآخر سنة.", "Renewable generation divided by total generation in 2000, 2010 and the latest year."],
  ex: { what: ["بيقسم توليد المتجددة (كلها، بما فيها المائية) على إجمالي التوليد في كل سنة، ويقارن ثلاث سنوات.",
               "It divides renewable generation (all of it, hydro included) by total generation each year and compares three years."],
        ana: ["زي ما تحسب نسبة الفواكه من إجمالي المشتريات: النسبة بتقول قد إيه اتحولت للسلة التانية.",
              "Like working out fruit's share of total groceries: the share says how far the basket has shifted."],
        where: ["EIA، السلسلتان <code>29-12</code> و<code>2-12</code> لمصر. <code>29-12</code> تشمل المائية، ومينفعش تتجمع مع <code>33-12</code>.",
               "EIA series <code>29-12</code> and <code>2-12</code> for Egypt. <code>29-12</code> includes hydro and must not be added to <code>33-12</code>."],
        why: ["الحصة هي المقياس اللي بيتابع بيه العالم تحول الطاقة، ولازم تتحسب على الإجمالي مش على نفسها.",
              "The share is how the world tracks the energy transition, and it must be computed against the total, not against itself."] },
  run: function () {
    var L = latest("gen", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var yrs = [2000, 2010, L.y].filter(function (y, i, a) { return a.indexOf(y) === i; });
    var rows = yrs.map(function (y) {
      var r = ratio("genren", "gen", "EGY", y);
      return [String(y), fmt(val("genren", "EGY", y), 1), fmt(val("gen", "EGY", y), 1), r === null ? "—" : pct(r * 100, 1)];
    });
    var last = ratio("genren", "gen", "EGY", L.y), first = ratio("genren", "gen", "EGY", yrs[0]);
    return {
      html: figs([[t("حصة المتجددة " + L.y, "Renewable share " + L.y), pct(last * 100, 1), "", "29-12 ÷ 2-12"],
                  [t("حصة المتجددة " + yrs[0], "Renewable share " + yrs[0]), first === null ? "—" : pct(first * 100, 1), "", "29-12 ÷ 2-12"],
                  [t("الفرق", "Change"), sgn((last - (first || 0)) * 100, 1) + " " + t("نقطة", "pt"), "", yrs[0] + "→" + L.y]]) +
        tbl([t("السنة", "Year"), t("توليد المتجددة", "Renewable generation"), t("إجمالي التوليد", "Total generation"), t("الحصة", "Share")], rows),
      f: "share(y) = renewable(y) ÷ total(y)\n" + L.y + ": " + fmt(val("genren", "EGY", L.y), 1) + " ÷ " + fmt(val("gen", "EGY", L.y), 1) + " = " + (last * 100).toFixed(2) + "%",
      as: t("المتجددة هنا تشمل المائية، والمائية شبه ثابتة في مصر، فحركة الحصة بتيجي أساساً من الشمس والرياح مقابل نمو الإجمالي.",
            "Renewables here include hydro, and hydro is nearly flat in Egypt, so the share moves mainly with solar and wind against total growth."),
      cn: t("حصة المتجددة من توليد الكهرباء في مصر " + pct(last * 100, 1) + " في " + L.y + (first !== null ? "، مقابل " + pct(first * 100, 1) + " في " + yrs[0] : "") +
            ". الحصة بتتحدد بحاجتين: نمو المتجددة ونمو الإجمالي، ولو الإجمالي كبر أسرع، الحصة تنزل حتى لو المتجددة زادت.",
            "The renewable share of Egypt's generation is " + pct(last * 100, 1) + " in " + L.y + (first !== null ? ", against " + pct(first * 100, 1) + " in " + yrs[0] : "") +
            ". The share depends on two things: renewable growth and total growth; if the total grows faster, the share falls even when renewables rise.")
    };
  }});

ana({ sec: "power", inds: ["gensolar"],
  t: ["الشمس: من صفر لرقم", "Solar: from zero to a number"],
  s: ["أول سنة ظهر فيها توليد شمسي، وآخر رقم، ومعدل النمو منذ أول سنة مؤثرة.", "The first year with solar output, the latest value, and growth since the first meaningful year."],
  ex: { what: ["بيلاقي أول سنة فيها توليد شمسي أكبر من 0.1 مليار كيلوواط·ساعة، ويقارن آخر رقم بيها، ويحسب النمو.",
               "It finds the first year with solar output above 0.1 TWh, compares the latest value with it, and computes growth."],
        ana: ["زي ما تتابع أول محل فتح في شارع جديد: أول سنة صفر، وبعدها رقم صغير، وبعدها رقم بيفرق.",
              "Like following the first shop on a new street: zero at first, then a small number, then a number that matters."],
        where: ["EIA، سلسلة <code>116-12</code> لمصر، مليار كيلوواط·ساعة.", "EIA series <code>116-12</code> for Egypt, billion kWh."],
        why: ["الشمس أسرع مصدر متجدد نمواً في المنطقة، وأول سنة مؤثرة بتقول متى بدأ التحول فعلاً مش على الورق.",
              "Solar is the fastest-growing renewable in the region, and the first meaningful year says when the shift actually started, not on paper."] },
  run: function () {
    var ys = years("gensolar", "EGY");
    if (!ys.length) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var first = null;
    ys.forEach(function (y) { if (first === null && val("gensolar", "EGY", y) > 0.1) first = y; });
    var L = latest("gensolar", "EGY");
    var g = first !== null ? grow("gensolar", "EGY", first, L.y) : null;
    return {
      html: figs([[t("أول سنة مؤثرة", "First meaningful year"), first === null ? t("لا يوجد", "none") : String(first), "", t("> 0.1 ت.ك.و.س", "> 0.1 TWh")],
                  [t("التوليد " + L.y, "Output " + L.y), fmt(L.v, 2), t("ت.ك.و.س", "TWh"), "116-12 · " + L.y],
                  [t("النمو منذ أول سنة", "Growth since"), g === null ? "—" : sgn(g * 100, 1) + "%", t("في السنة", "per year"), t("مركّب", "compound")]]),
      f: "first year with solar > 0.1 TWh: " + (first === null ? "—" : first) + "\nvalue(" + L.y + ") = " + fmt(L.v, 2) + " TWh",
      as: t("حد 0.1 مليار كيلوواط·ساعة اختيار لعرض البداية، ومش حد من EIA. القيم الأصغر من كده موجودة لكنها مش مؤثرة.",
            "The 0.1 TWh threshold is a display choice, not an EIA threshold. Smaller values exist but do not move the total."),
      cn: t("التوليد الشمسي في مصر بدأ يبقى مؤثراً سنة " + (first === null ? "—" : first) + "، ووصل " + fmt(L.v, 2) + " مليار كيلوواط·ساعة في " + L.y +
            (g !== null ? "، بمعدل نمو " + sgn(g * 100, 1) + "% في السنة من أول سنة" : "") + ".",
            "Solar output in Egypt became meaningful in " + (first === null ? "—" : first) + " and reached " + fmt(L.v, 2) + " billion kWh in " + L.y +
            (g !== null ? ", growing " + sgn(g * 100, 1) + "% a year from the first year" : "") + ".")
    };
  }});

ana({ sec: "power", inds: ["genwind"],
  t: ["الرياح: أقدم من الشمس، وأبطأ في النمو؟", "Wind: older than solar, slower to grow?"],
  s: ["أول سنة مؤثرة للرياح، وآخر رقم، ومعدل النمو منذ أول سنة، ومقارنته بالشمس.", "Wind's first meaningful year, the latest value, growth since then, and the comparison with solar."],
  ex: { what: ["بيكرر نفس الحساب على الرياح، ويقارن معدل نموها بمعدل نمو الشمس من أول سنة لكل واحدة.",
               "It repeats the same computation for wind and compares its growth with solar's from each one's first year."],
        ana: ["زي ما تقارن عدّاء بدأ بدري وعدّاء بدأ متأخر: المهم سرعة كل واحد من نقطة بدايته.",
              "Like comparing a runner who started early with one who started late: what matters is each one's speed from their own start."],
        where: ["EIA، السلسلتان <code>37-12</code> و<code>116-12</code> لمصر.", "EIA series <code>37-12</code> and <code>116-12</code> for Egypt."],
        why: ["الرياح في مصر بدأت قبل الشمس بسنين، والسؤال هل التوسع استمر ولا وقف لما الشمس كبرت.",
              "Wind started in Egypt years before solar; the question is whether expansion continued or stalled once solar grew."] },
  run: function () {
    var ys = years("genwind", "EGY");
    if (!ys.length) return { html: note(t("لا توجد بيانات.", "No data.")) };
    function firstAbove(code) {
      var f = null;
      years(code, "EGY").forEach(function (y) { if (f === null && val(code, "EGY", y) > 0.1) f = y; });
      return f;
    }
    var fw = firstAbove("genwind"), fs = firstAbove("gensolar");
    var L = latest("genwind", "EGY");
    var gw = fw !== null ? grow("genwind", "EGY", fw, L.y) : null;
    var gs = fs !== null ? grow("gensolar", "EGY", fs, latest("gensolar", "EGY").y) : null;
    return {
      html: figs([[t("أول سنة للرياح", "Wind's first year"), fw === null ? "—" : String(fw), "", "> 0.1 ت.ك.و.س"],
                  [t("توليد الرياح " + L.y, "Wind output " + L.y), fmt(L.v, 2), t("ت.ك.و.س", "TWh"), "37-12 · " + L.y],
                  [t("نمو الرياح", "Wind growth"), gw === null ? "—" : sgn(gw * 100, 1) + "%", t("في السنة", "per year"), "من " + (fw || "—")],
                  [t("نمو الشمس", "Solar growth"), gs === null ? "—" : sgn(gs * 100, 1) + "%", t("في السنة", "per year"), "من " + (fs || "—")]]),
      f: "wind: first year > 0.1 TWh = " + (fw === null ? "—" : fw) + ", value(" + L.y + ") = " + fmt(L.v, 2) + " TWh\nsolar: first year = " + (fs === null ? "—" : fs),
      as: t("كل مصدر بيتقاس من أول سنة بتاعته، فالمقارنة بين المعدلين مش بين نفس الفترة.",
            "Each source is measured from its own first year, so the two rates cover different periods."),
      cn: t("الرياح بدأت في " + (fw === null ? "—" : fw) + " ووصلت " + fmt(L.v, 2) + " مليار كيلوواط·ساعة في " + L.y +
            (gw !== null ? " بمعدل " + sgn(gw * 100, 1) + "% في السنة" : "") +
            (gs !== null ? "، مقابل " + sgn(gs * 100, 1) + "% للشمس من " + fs : "") + ". الفرق في المعدل بيعكس نقطة البداية المختلفة.",
            "Wind started in " + (fw === null ? "—" : fw) + " and reached " + fmt(L.v, 2) + " billion kWh in " + L.y +
            (gw !== null ? " at " + sgn(gw * 100, 1) + "% a year" : "") +
            (gs !== null ? ", against " + sgn(gs * 100, 1) + "% for solar from " + fs : "") + ". The gap in rates reflects different starting points.")
    };
  }});

ana({ sec: "power", inds: ["genhydro", "gen"],
  t: ["المائية: الرقم اللي مش بيتحرك", "Hydro: the number that does not move"],
  s: ["تغير التوليد المائي في آخر عشرين سنة، وحصته من التوليد في آخر سنة.", "The change in hydro output over the last twenty years, and its share of generation in the latest year."],
  ex: { what: ["بيقارن التوليد المائي في آخر سنة بسنة قبلها بعشرين سنة، ويطلع الفرق والنسبة، وحصته من الإجمالي.",
               "It compares hydro output in the latest year with twenty years earlier, computes the difference and share, and its share of the total."],
        ana: ["زي ما تلاحظ إن مروحة السقف بتلف بنفس السرعة: مش خبر، لكنها مرجع ثابت تقيس بيه الباقي.",
              "Like noticing the ceiling fan spins at the same speed: not news, but a fixed reference against which you measure the rest."],
        where: ["EIA، السلسلتان <code>33-12</code> و<code>2-12</code> لمصر.", "EIA series <code>33-12</code> and <code>2-12</code> for Egypt."],
        why: ["المائية في مصر مرتبطة بمياه النيل والسد العالي، فثباتها معناه إن أي زيادة في المتجددة جاية من الشمس والرياح.",
              "Egypt's hydro depends on Nile water and the High Dam, so its flatness means any renewable growth comes from solar and wind."] },
  run: function () {
    var L = latest("genhydro", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y0 = L.y - 20, a = val("genhydro", "EGY", y0);
    if (a === null) return { html: note(t("السنة المطلوبة غير متاحة.", "The needed year is not available.")) };
    var sh = ratio("genhydro", "gen", "EGY", L.y);
    return {
      html: figs([[t("المائية " + y0, "Hydro " + y0), fmt(a, 1), t("ت.ك.و.س", "TWh"), "33-12 · " + y0],
                  [t("المائية " + L.y, "Hydro " + L.y), fmt(L.v, 1), t("ت.ك.و.س", "TWh"), "33-12 · " + L.y],
                  [t("التغير", "Change"), sgn(L.v - a, 1), t("ت.ك.و.س", "TWh"), pct(((L.v - a) / a) * 100, 1)],
                  [t("حصتها " + L.y, "Its share " + L.y), sh === null ? "—" : pct(sh * 100, 1), "", "33-12 ÷ 2-12"]]),
      f: "change = V(" + L.y + ") − V(" + y0 + ") = " + fmt(L.v - a, 1) + " TWh\nshare = " + fmt(L.v, 1) + " ÷ " + fmt(val("gen", "EGY", L.y), 1) + " = " + (sh ? (sh * 100).toFixed(1) : "—") + "%",
      as: t("مقارنة سنتين ببعض، مش اتجاه كامل. سنة جفاف أو سنة غزيرة بتفرق في المائية أكتر من أي مصدر تاني.",
            "A comparison of two years, not a full trend. A dry or wet year moves hydro more than any other source."),
      cn: t("التوليد المائي تغير " + sgn(L.v - a, 1) + " مليار كيلوواط·ساعة بين " + y0 + " و" + L.y + " (" + pct(((L.v - a) / a) * 100, 1) +
            ")، وحصته من التوليد " + (sh === null ? "—" : pct(sh * 100, 1)) + " في " + L.y + ". يعني المائية شبه ثابتة، والنمو الجاي من غيرها.",
            "Hydro output changed by " + sgn(L.v - a, 1) + " billion kWh between " + y0 + " and " + L.y + " (" + pct(((L.v - a) / a) * 100, 1) +
            "), and its share of generation is " + (sh === null ? "—" : pct(sh * 100, 1)) + " in " + L.y + ". Hydro is nearly flat, and growth comes from elsewhere.")
    };
  }});

ana({ sec: "power", inds: ["gengas", "genoil", "gencoal", "genren", "gen"],
  t: ["مزيج الكهرباء: مين بيولّد الكهرباء فعلاً؟", "The power mix: what actually generates the electricity?"],
  s: ["حصص الغاز والنفط والفحم والمتجددة من التوليد في آخر سنة، مع فحص مجموع المكونات مقابل الإجمالي.", "The gas, oil, coal and renewable shares of generation in the latest year, with a check of the components against the total."],
  ex: { what: ["بيقسم كل وقود على إجمالي التوليد في آخر سنة، ويجمع المكونات ويقارنها بالإجمالي عشان يبان أي فرق.",
               "It divides each fuel by total generation in the latest year, adds the components and compares them with the total so any gap shows."],
        ana: ["زي ما تفكك فاتورة كهرباء البيت على الأجهزة: التكييف كام، والسخان كام، والباقي كام، ومجموعهم لازم يساوي الفاتورة.",
              "Like splitting a household electricity bill by appliance: air conditioning, water heater, the rest, and the parts must add to the bill."],
        where: ["EIA، السلاسل <code>31-12</code> و<code>32-12</code> و<code>30-12</code> و<code>29-12</code> والإجمالي <code>2-12</code> لمصر.",
               "EIA series <code>31-12</code>, <code>32-12</code>, <code>30-12</code>, <code>29-12</code> and the total <code>2-12</code> for Egypt."],
        why: ["المزيج هو اللي بيحدد الانبعاثات وتكلفة الوقود وحساسية الشبكة لأي نقص في وقود واحد.",
              "The mix decides emissions, fuel cost, and how exposed the grid is to a shortfall in any one fuel."] },
  run: function () {
    var L = latest("gen", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y = L.y, parts = ["gengas", "genoil", "gencoal", "genren"];
    var vals = parts.map(function (k) { return val(k, "EGY", y); });
    if (vals.some(function (v) { return v === null; })) return { html: note(t("مكونات المزيج غير متاحة لسنة " + y + " في هذا الملف.", "The mix components are not available for " + y + " in this file.")) };
    var sum = vals.reduce(function (s, v) { return s + v; }, 0), tot = L.v;
    var rows = parts.map(function (k, i) { return [esc(iname(k)), fmt(vals[i], 1), pct((vals[i] / tot) * 100, 1)]; });
    return {
      html: figs([[t("الغاز", "Gas"), pct((vals[0] / tot) * 100, 1), "", "31-12 ÷ 2-12"],
                  [t("النفط", "Oil"), pct((vals[1] / tot) * 100, 1), "", "32-12 ÷ 2-12"],
                  [t("المتجددة (بالمائية)", "Renewables (with hydro)"), pct((vals[3] / tot) * 100, 1), "", "29-12 ÷ 2-12"],
                  [t("فرق الفحص", "Check gap"), sgn(tot - sum, 1), t("ت.ك.و.س", "TWh"), pct(((tot - sum) / tot) * 100, 1)]]) +
        tbl([t("المصدر", "Source"), t("ت.ك.و.س", "TWh"), t("الحصة", "Share")], rows),
      f: "share(k) = V(k," + y + ") ÷ V(2-12," + y + ")\nΣ components = " + fmt(sum, 1) + " TWh vs total " + fmt(tot, 1) + " TWh (gap " + pct(((tot - sum) / tot) * 100, 1) + ")",
      as: t("الفحص بيفترض إن المكونات الأربعة تغطي كل التوليد. الفرق المتبقي هو التوليد من مصادر مش في الأربعة (نووية أو غازات أخرى)، ومحسوب هنا كفرق مش كسلسلة.",
            "The check assumes the four components cover all generation. The remaining gap is generation from sources outside the four (nuclear or other gases), shown here as a difference, not as a series."),
      cn: t("في " + y + "، الغاز شكّل " + pct((vals[0] / tot) * 100, 1) + " من توليد الكهرباء في مصر، والنفط " + pct((vals[1] / tot) * 100, 1) +
            "، والفحم " + pct((vals[2] / tot) * 100, 1) + "، والمتجددة " + pct((vals[3] / tot) * 100, 1) +
            ". مجموع المكونات يقل عن الإجمالي بـ" + pct(((tot - sum) / tot) * 100, 1) + "، وده الجزء اللي مش في الأربع سلاسل.",
            "In " + y + ", gas made up " + pct((vals[0] / tot) * 100, 1) + " of Egypt's generation, oil " + pct((vals[1] / tot) * 100, 1) +
            ", coal " + pct((vals[2] / tot) * 100, 1) + " and renewables " + pct((vals[3] / tot) * 100, 1) +
            ". The components fall short of the total by " + pct(((tot - sum) / tot) * 100, 1) + ", the part not in the four series.")
    };
  }});

ana({ sec: "power", inds: ["genren", "gen"],
  t: ["مصر والجيران: حصة المتجددة", "Egypt and its neighbours: the renewable share"],
  s: ["حصة المتجددة من التوليد في آخر سنة لكل دولة، مرتبة.", "The renewable share of generation in each country's latest year, ranked."],
  ex: { what: ["لكل دولة، بيقسم توليد المتجددة على إجمالي التوليد في آخر سنة عندها، ويرتب النسب.",
               "For each country it divides renewable generation by total generation in its latest year and ranks the shares."],
        ana: ["زي ما ترتب المدارس حسب نسبة الفصول المكيفة: النسبة بتسمح بمقارنة مدرسة كبيرة بمدرسة صغيرة.",
              "Like ranking schools by the share of air-conditioned classrooms: the share lets a big school and a small one be compared."],
        where: ["EIA، السلسلتان <code>29-12</code> و<code>2-12</code> لكل دولة.", "EIA series <code>29-12</code> and <code>2-12</code> for each country."],
        why: ["المقارنة بتقول هل مصر متقدمة ولا متأخرة في التحول، ومن هي النموذج القريب اللي ينفع تتعلم منه.",
              "The comparison says whether Egypt is ahead or behind in the transition, and which nearby case is worth learning from."] },
  run: function () {
    var rows = [];
    CTC.forEach(function (c) {
      var L = latest("gen", c);
      if (!L) return;
      var r = ratio("genren", "gen", c, L.y);
      if (r !== null) rows.push({ c: c, r: r, y: L.y, ren: val("genren", c, L.y), gen: L.v });
    });
    if (rows.length < 3) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    rows.sort(function (a, b) { return b.r - a.r; });
    var eg = rows.filter(function (r) { return r.c === "EGY"; })[0];
    return {
      html: figs([[t("حصة مصر", "Egypt's share"), eg ? pct(eg.r * 100, 1) : "—", "", eg ? eg.y + "" : ""],
                  [t("ترتيب مصر", "Egypt's rank"), eg ? (rows.map(function (r) { return r.c; }).indexOf("EGY") + 1) + " / " + rows.length : "—", "", t("الأعلى أولاً", "highest first")],
                  [t("الأعلى", "Highest"), cname(rows[0].c), "", pct(rows[0].r * 100, 1)]]) +
        tbl([t("الدولة", "Country"), t("المتجددة", "Renewables"), t("الإجمالي", "Total"), t("الحصة", "Share"), t("السنة", "Year")],
          rows.map(function (r) { return [esc(cname(r.c)), fmt(r.ren, 1), fmt(r.gen, 1), pct(r.r * 100, 1), String(r.y)]; })),
      f: "share(c) = renewable(c, y) ÷ generation(c, y), each at its own latest year",
      as: t("كل دولة بسنتها. المتجددة تشمل المائية، ودولة زي جنوب أفريقيا عندها فحم كبير فحصة المتجددة فيها بتتحسب على إجمالي ضخم.",
            "Each country at its own year. Renewables include hydro, and a country like South Africa has large coal output, so its renewable share is computed against a very large total."),
      cn: t("حصة المتجددة في مصر " + (eg ? pct(eg.r * 100, 1) + " (" + eg.y + ")" : "—") + "، والمرتبة " +
            (eg ? (rows.map(function (r) { return r.c; }).indexOf("EGY") + 1) : "—") + " من " + rows.length +
            ". الأعلى " + cname(rows[0].c) + " بـ" + pct(rows[0].r * 100, 1) + ".",
            "Egypt's renewable share is " + (eg ? pct(eg.r * 100, 1) + " (" + eg.y + ")" : "—") + ", ranking " +
            (eg ? (rows.map(function (r) { return r.c; }).indexOf("EGY") + 1) : "—") + " of " + rows.length +
            ". The highest is " + cname(rows[0].c) + " at " + pct(rows[0].r * 100, 1) + ".")
    };
  }});

ana({ sec: "power", inds: ["gen", "eleccons"],
  t: ["الفاقد في الشبكة: الفرق بين التوليد والاستهلاك", "Grid losses: the gap between generation and consumption"],
  s: ["نسبة الفاقد (توليد − استهلاك) من التوليد، في 2000 وآخر سنة، ومقارنة بالدول الأخرى.", "Losses (generation − consumption) as a share of generation in 2000 and the latest year, and against other countries."],
  ex: { what: ["بيطرح استهلاك الكهرباء من التوليد، ويقسم الفرق على التوليد، ويقارن سنتين والدول.",
               "It subtracts electricity consumption from generation, divides by generation, and compares two years and countries."],
        ana: ["زي ما تقيس المية اللي ضاعت في مواسير البيت: الفرق بين اللي دخل واللي وصل للصنابير.",
              "Like measuring the water lost in household pipes: the gap between what entered and what reached the taps."],
        where: ["EIA، السلسلتان <code>2-12</code> و<code>2-2</code>.", "EIA series <code>2-12</code> and <code>2-2</code>."],
        why: ["الفاقد الكبير معناه وقود بيتحرق من غير ما حد ينتفع بيه، وتحسينه أرخص من بناء محطة.",
              "Large losses mean fuel burned with nobody benefiting, and fixing them is cheaper than building a plant."] },
  run: function () {
    var L = latest("gen", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    function loss(c, y) {
      var g = val("gen", c, y), e = val("eleccons", c, y);
      if (!g || e === null) return null;
      return (g - e) / g;
    }
    var a = loss("EGY", 2000), b = loss("EGY", L.y);
    var peers = [];
    CTC.forEach(function (c) { var l = loss(c, L.y); if (l !== null) peers.push({ c: c, l: l }); });
    peers.sort(function (x, y) { return y.l - x.l; });
    return {
      html: figs([[t("الفاقد " + L.y, "Losses " + L.y), b === null ? "—" : pct(b * 100, 1), "", "2-12 − 2-2"],
                  [t("الفاقد 2000", "Losses 2000"), a === null ? "—" : pct(a * 100, 1), "", "2-12 − 2-2"],
                  [t("ترتيب مصر", "Egypt's rank"), (peers.map(function (p) { return p.c; }).indexOf("EGY") + 1) + " / " + peers.length, "", t("الأعلى فاقداً أولاً", "highest loss first")]]) +
        tbl([t("الدولة", "Country"), t("الفاقد", "Losses"), t("السنة", "Year")], peers.map(function (p) { return [esc(cname(p.c)), pct(p.l * 100, 1), String(L.y)]; })),
      f: "loss(y) = (generation − consumption) ÷ generation\n" + L.y + ": (" + fmt(val("gen", "EGY", L.y), 1) + " − " + fmt(val("eleccons", "EGY", L.y), 1) + ") ÷ " + fmt(val("gen", "EGY", L.y), 1) + " = " + (b === null ? "—" : (b * 100).toFixed(1) + "%"),
      as: t("الفرق بين التوليد والاستهلاك في EIA يشمل فاقد النقل والتوزيع واستهلاك المحطات لنفسها، فمش فاقد تقني صافٍ.",
            "EIA's generation-minus-consumption gap includes transmission and distribution losses and plants' own use, so it is not pure technical loss."),
      cn: t("الفاقد المحسوب في مصر " + (b === null ? "—" : pct(b * 100, 1)) + " من التوليد في " + L.y + " مقابل " + (a === null ? "—" : pct(a * 100, 1)) + " في 2000" +
            "، والمرتبة " + (peers.map(function (p) { return p.c; }).indexOf("EGY") + 1) + " من " + peers.length + " في نفس السنة.",
            "Egypt's computed loss is " + (b === null ? "—" : pct(b * 100, 1)) + " of generation in " + L.y + " against " + (a === null ? "—" : pct(a * 100, 1)) + " in 2000" +
            ", ranking " + (peers.map(function (p) { return p.c; }).indexOf("EGY") + 1) + " of " + peers.length + " in the same year.")
    };
  }});

ana({ sec: "power", inds: ["gen"],
  t: ["تركيا ومصر: توليد الكهرباء", "Türkiye and Egypt: electricity generation"],
  s: ["نسبة توليد تركيا إلى توليد مصر، وتغير النسبة منذ 2000.", "Türkiye's generation relative to Egypt's, and how the ratio changed since 2000."],
  ex: { what: ["بيقسم توليد تركيا على توليد مصر في آخر سنة مشتركة، ويقارن النسبة بنسبة سنة 2000.",
               "It divides Türkiye's generation by Egypt's in the latest common year and compares that ratio with 2000."],
        ana: ["زي ما تقارن فاتورة كهرباء بيتين في نفس الشارع: النسبة بتقول مين كبر أكتر مع الوقت.",
              "Like comparing two households' electricity bills on the same street: the ratio says who grew faster over time."],
        where: ["EIA، سلسلة <code>2-12</code> للبلدين.", "EIA series <code>2-12</code> for both countries."],
        why: ["تركيا ومصر متقاربين في الحجم والسكان، فالمقارنة بتقول إذا كان نمو الطلب في مصر أسرع ولا أبطأ من نظيره.",
              "Türkiye and Egypt are close in size and population, so the comparison says whether demand growth in Egypt has been faster or slower than its counterpart."] },
  run: function () {
    var ys = years("gen", "EGY").filter(function (y) { return val("gen", "TUR", y) !== null; });
    if (!ys.length) return { html: note(t("لا توجد سنة مشتركة.", "No common year.")) };
    var y = ys[ys.length - 1];
    var r1 = val("gen", "TUR", y) / val("gen", "EGY", y);
    var r0 = (val("gen", "TUR", 2000) && val("gen", "EGY", 2000)) ? val("gen", "TUR", 2000) / val("gen", "EGY", 2000) : null;
    return {
      html: figs([[t("تركيا " + y, "Türkiye " + y), fmt(val("gen", "TUR", y), 1), t("ت.ك.و.س", "TWh"), "2-12 · " + y],
                  [t("مصر " + y, "Egypt " + y), fmt(val("gen", "EGY", y), 1), t("ت.ك.و.س", "TWh"), "2-12 · " + y],
                  [t("النسبة " + y, "Ratio " + y), "×" + fmt(r1, 2), "", "TUR ÷ EGY"],
                  [t("النسبة 2000", "Ratio 2000"), r0 === null ? "—" : "×" + fmt(r0, 2), "", "TUR ÷ EGY"]]),
      f: "ratio(y) = G(TUR, y) ÷ G(EGY, y)\n" + y + ": " + fmt(val("gen", "TUR", y), 1) + " ÷ " + fmt(val("gen", "EGY", y), 1) + " = " + r1.toFixed(2),
      as: t("نفس السنة ونفس الوحدة. النسبة بتقارن حجم التوليد ومش بتقارن كفاءة الاستخدام ولا نصيب الفرد.",
            "Same year and unit. The ratio compares generation size, not efficiency of use or per-person consumption."),
      cn: t("توليد تركيا " + fmt(r1, 2) + " ضعف توليد مصر في " + y + (r0 !== null ? "، مقابل " + fmt(r0, 2) + " ضعف في 2000" : "") +
            ". يعني الفجوة " + (r0 !== null && r1 > r0 ? "اتسعت" : "ضاقت") + " بين البلدين في الكهرباء.",
            "Türkiye's generation is " + fmt(r1, 2) + " times Egypt's in " + y + (r0 !== null ? ", against " + fmt(r0, 2) + " times in 2000" : "") +
            ". The gap between the two countries in electricity has " + (r0 !== null && r1 > r0 ? "widened" : "narrowed") + ".")
    };
  }});

ana({ sec: "power", inds: ["gencoal", "gen", "coalcons"],
  t: ["جنوب أفريقيا: كهرباء من فحم", "South Africa: electricity from coal"],
  s: ["حصة الفحم من توليد الكهرباء في جنوب أفريقيا ومصر في آخر سنة متاحة للبلدين.", "The coal share of electricity generation in South Africa and Egypt in the latest year available for both."],
  ex: { what: ["بيقسم توليد الكهرباء من الفحم على إجمالي التوليد في البلدين في سنة واحدة، ويقارن.",
               "It divides coal-fired generation by total generation in both countries in one year and compares them."],
        ana: ["زي ما تقارن بيتين: واحد بيسخن بالغاز والتاني بالفحم. نفس الحاجة (حرارة) ببصمة مختلفة تماماً.",
              "Like comparing two houses: one heats with gas, the other with coal. Same need (heat), very different footprint."],
        where: ["EIA، السلاسل <code>30-12</code> و<code>2-12</code> و<code>7-2</code>.", "EIA series <code>30-12</code>, <code>2-12</code> and <code>7-2</code>."],
        why: ["الفحم أرخص وقود وأكترهم انبعاثاً، فحصة الفحم بتفسر الفرق الكبير في كثافة الكربون بين البلدين.",
              "Coal is the cheapest fuel and the highest emitter, so its share explains much of the difference in carbon intensity between the two."] },
  run: function () {
    var ys = years("gencoal", "EGY").filter(function (y) { return val("gen", "EGY", y) && val("gen", "ZAF", y) && val("gencoal", "ZAF", y) !== null; });
    if (!ys.length) return { html: note(t("لا توجد سنة مشتركة.", "No common year.")) };
    var y = ys[ys.length - 1];
    var za = val("gencoal", "ZAF", y) / val("gen", "ZAF", y), eg = (val("gencoal", "EGY", y) || 0) / val("gen", "EGY", y);
    return {
      html: figs([[t("فحم جنوب أفريقيا " + y, "South Africa coal " + y), pct(za * 100, 1), "", "30-12 ÷ 2-12"],
                  [t("فحم مصر " + y, "Egypt coal " + y), pct(eg * 100, 2), "", "30-12 ÷ 2-12"],
                  [t("الفرق", "Difference"), pct((za - eg) * 100, 1), t("نقطة", "points"), t("محسوب", "computed")]]) +
        tbl([t("الدولة", "Country"), t("فحم", "Coal"), t("إجمالي التوليد", "Total generation"), t("الحصة", "Share")], [
          [esc(cname("ZAF")), fmt(val("gencoal", "ZAF", y), 1), fmt(val("gen", "ZAF", y), 1), pct(za * 100, 1)],
          [esc(cname("EGY")), fmt(val("gencoal", "EGY", y) || 0, 1), fmt(val("gen", "EGY", y), 1), pct(eg * 100, 2)]]),
      f: "share = coal_generation ÷ total_generation\nZAF: " + fmt(val("gencoal", "ZAF", y), 1) + " ÷ " + fmt(val("gen", "ZAF", y), 1) + " = " + (za * 100).toFixed(1) + "%\nEGY: " + fmt(val("gencoal", "EGY", y) || 0, 1) + " ÷ " + fmt(val("gen", "EGY", y), 1) + " = " + (eg * 100).toFixed(2) + "%",
      as: t("نفس السنة ونفس المصدر. حصة الفحم مش بتقيس كفاءة المحطات ولا نوع الفحم، وبتقيس الوزن في المزيج فقط.",
            "Same year and source. The coal share does not measure plant efficiency or coal type, only weight in the mix."),
      cn: t("في " + y + "، الفحم ولّد " + pct(za * 100, 1) + " من كهرباء جنوب أفريقيا، مقابل " + pct(eg * 100, 2) + " في مصر. الفرق " +
            pct((za - eg) * 100, 1) + " نقطة، وهو أكبر فرق في مزيج الكهرباء بين البلدين.",
            "In " + y + ", coal generated " + pct(za * 100, 1) + " of South Africa's electricity against " + pct(eg * 100, 2) + " in Egypt. The difference is " +
            pct((za - eg) * 100, 1) + " points, the largest gap in the power mix between the two countries.")
    };
  }});
