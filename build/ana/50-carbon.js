/* ============================================================================
   Section 5 — Emissions and the carbon intensity of energy
   ========================================================================== */
sec("carbon", "الانبعاثات وكثافة الكربون", "Emissions and carbon intensity");

ana({ sec: "carbon", inds: ["co2"],
  t: ["انبعاثات الكربون في مصر: المسار والترتيب", "Egypt's CO2 emissions: the path and the rank"],
  s: ["أول رقم وآخر رقم، والمعدل السنوي، والترتيب بين الدول الاثنتي عشرة.", "The first and last values, the annual rate, and the rank among the twelve countries."],
  ex: { what: ["بيقارن أول وآخر رقم لانبعاثات مصر، ويحسب المعدل المركّب، ويطلع ترتيبها بين الدول الاثنتي عشرة.",
               "It compares Egypt's first and last emissions values, computes the compound rate, and gives its rank among the twelve countries."],
        ana: ["زي ما تتابع عداد الكهرباء في البيت من أول الشهر لآخره: الرقم الأخير مهم، لكن المسار هو اللي بيقول هتوصل لفين.",
              "Like following a household electricity meter from the start of the month: the last number matters, but the path says where you are heading."],
        where: ["EIA، سلسلة <code>4008-8</code> لمصر والدول الأخرى، مليون طن متري CO₂، 1980–2025.", "EIA series <code>4008-8</code> for Egypt and the others, million metric tons CO₂, 1980–2025."],
        why: ["الانبعاثات هي المقياس اللي بيتفاوض عليه العالم، ومصر طرف في هذه المفاوضات بميزان طاقة غازي بالأساس.",
              "Emissions are the measure the world negotiates over, and Egypt is a party to that with a gas-heavy energy balance."] },
  run: function () {
    var c = chg("co2", "EGY", 0, 9999);
    if (!c.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var rows = rankAt("co2", 9999), eg = rows.filter(function (r) { return r.cty === "EGY"; })[0];
    return {
      html: figs([[t("في " + c.y0, "In " + c.y0), fmt(c.a, 1), t("مليون طن", "Mt"), "4008-8 · " + c.y0],
                  [t("في " + c.y1, "In " + c.y1), fmt(c.b, 1), t("مليون طن", "Mt"), "4008-8 · " + c.y1],
                  [t("المعدل السنوي", "Annual rate"), sgn(c.cagr * 100, 2) + "%", t("مركّب", "compound"), t("محسوب", "computed")],
                  [t("الترتيب", "Rank"), eg.rank + " / " + rows.length, "", t("الأعلى أولاً", "highest first")]]),
      f: "rate = (V(" + c.y1 + ")/V(" + c.y0 + "))^(1/" + c.n + ") − 1 = " + (c.cagr * 100).toFixed(3) + "% per year\nchange = " + fmt(c.b - c.a, 1) + " Mt",
      as: t("السلسلة انبعاثات من حرق الوقود الأحفوري فقط. الزراعة وتغير استخدام الأراضي خارج الرقم.",
            "The series covers emissions from burning fossil fuels only. Agriculture and land-use change are outside it."),
      cn: t("انبعاثات مصر زادت من " + fmt(c.a, 1) + " إلى " + fmt(c.b, 1) + " مليون طن بين " + c.y0 + " و" + c.y1 +
            " (" + sgn(c.cagr * 100, 2) + "% في السنة)، وهي المرتبة " + eg.rank + " من " + rows.length + " في المجموعة.",
            "Egypt's emissions rose from " + fmt(c.a, 1) + " to " + fmt(c.b, 1) + " million tons between " + c.y0 + " and " + c.y1 +
            " (" + sgn(c.cagr * 100, 2) + "% a year), ranking " + eg.rank + " of " + rows.length + " in the group.")
    };
  }});

ana({ sec: "carbon", inds: ["co2", "tecons"],
  t: ["كثافة الكربون: كام كربون في كل وحدة طاقة؟", "Carbon intensity: how much carbon per unit of energy?"],
  s: ["الانبعاثات مقسومة على إجمالي الطاقة المستهلكة، لمصر في 2000 وآخر سنة، والدول الأخرى.", "Emissions divided by total energy consumed, for Egypt in 2000 and the latest year, and for the other countries."],
  ex: { what: ["بيقسم الانبعاثات على إجمالي الطاقة المستهلكة في نفس السنة، ويطلع طن كربون لكل طن مكافئ نفط، ويقارن السنين والدول.",
               "It divides emissions by total energy consumed in the same year, giving tons of CO2 per tonne of oil equivalent, and compares years and countries."],
        ana: ["زي ما تقيس كام سعرات في كل جرام أكل: الرقم بيوصف نوع الأكل مش كميته.",
              "Like measuring calories per gram of food: the figure describes the kind of food, not the amount."],
        where: ["EIA، السلسلتان <code>4008-8</code> و<code>44-2</code>، نفس السنة.", "EIA series <code>4008-8</code> and <code>44-2</code>, same year."],
        why: ["الكثافة بتعزل أثر التركيبة عن أثر الحجم: بلد ممكن يستهلك طاقة أكتر وينتج كربون أقل لو مزيجه أنضف.",
              "Intensity separates the effect of mix from the effect of size: a country can consume more energy and emit less if its mix is cleaner."] },
  run: function () {
    var L = latest("tecons", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y = L.y, e = ratio("co2", "tecons", "EGY", y), e0 = ratio("co2", "tecons", "EGY", 2000);
    if (e === null) return { html: note(t("لا توجد بيانات لنفس السنة.", "No data for the same year.")) };
    var peers = [];
    CTC.forEach(function (c) { var r = ratio("co2", "tecons", c, y); if (r !== null) peers.push({ c: c, r: r }); });
    peers.sort(function (a, b) { return b.r - a.r; });
    return {
      html: figs([[t("مصر " + y, "Egypt " + y), fmt(e, 2), t("طن CO₂ / طن مكافئ", "t CO₂ / toe"), "4008-8 ÷ 44-2"],
                  [t("مصر 2000", "Egypt 2000"), e0 === null ? "—" : fmt(e0, 2), t("طن CO₂ / طن مكافئ", "t CO₂ / toe"), "4008-8 ÷ 44-2"],
                  [t("ترتيب مصر", "Egypt's rank"), (peers.map(function (p) { return p.c; }).indexOf("EGY") + 1) + " / " + peers.length, "", t("الأعلى أولاً", "highest first")]]) +
        tbl([t("الدولة", "Country"), t("طن CO₂ لكل طن مكافئ", "t CO₂ per toe"), t("السنة", "Year")], peers.map(function (p) { return [esc(cname(p.c)), fmt(p.r, 2), String(y)]; })),
      f: "intensity(y) = CO2(y) ÷ total_energy(y)\n" + y + ": " + fmt(val("co2", "EGY", y), 1) + " ÷ " + fmt(val("tecons", "EGY", y), 1) + " = " + e.toFixed(3),
      as: t("الاتنين من نفس المصدر والسنة. إجمالي الطاقة يشمل كل المصادر، فالرقم بيتأثر بحصة الفحم والنفط مقابل الغاز والمتجددة.",
            "Both from the same source and year. Total energy covers all sources, so the figure moves with the share of coal and oil against gas and renewables."),
      cn: t("كثافة الكربون في مصر " + fmt(e, 2) + " طن CO₂ لكل طن مكافئ نفط في " + y + (e0 !== null ? "، مقابل " + fmt(e0, 2) + " في 2000" : "") +
            "، والمرتبة " + (peers.map(function (p) { return p.c; }).indexOf("EGY") + 1) + " من " + peers.length + ". الأعلى " + cname(peers[0].c) + " بـ" + fmt(peers[0].r, 2) + ".",
            "Egypt's carbon intensity is " + fmt(e, 2) + " tons of CO₂ per tonne of oil equivalent in " + y + (e0 !== null ? ", against " + fmt(e0, 2) + " in 2000" : "") +
            ", ranking " + (peers.map(function (p) { return p.c; }).indexOf("EGY") + 1) + " of " + peers.length + ". The highest is " + cname(peers[0].c) + " at " + fmt(peers[0].r, 2) + ".")
    };
  }});

ana({ sec: "carbon", inds: ["co2oil", "co2gas", "co2coal", "co2"],
  t: ["مين زوّد الانبعاثات: النفط ولا الغاز ولا الفحم؟", "What drove the emissions rise: oil, gas or coal?"],
  s: ["تغير انبعاثات كل وقود من 2000 لآخر سنة، وحصته من إجمالي الزيادة.", "Each fuel's emissions change from 2000 to the latest year, and its share of the total increase."],
  ex: { what: ["بيطلع الفرق بين انبعاثات كل وقود في سنتين، ويقسمه على إجمالي الزيادة، ويطلع نصيب كل وقود من الزيادة.",
               "It computes each fuel's emissions change between two years, divides by the total change, and gives each fuel's share of the increase."],
        ana: ["زي ما تفكك زيادة فاتورة البيت على الأجهزة: التكييف زوّد كام، والسخان كام، والباقي كام.",
              "Like splitting a household bill increase by appliance: how much from air conditioning, how much from the water heater, how much from the rest."],
        where: ["EIA، السلاسل <code>4006-8</code> (نفط) و<code>4010-8</code> (غاز) و<code>4002-8</code> (فحم) لمصر.", "EIA series <code>4006-8</code> (oil), <code>4010-8</code> (gas) and <code>4002-8</code> (coal) for Egypt."],
        why: ["التفكيك بيقول أي وقود هو المشكلة، وبالتالي أي سياسة (تحويل كهرباء لغاز، كفاءة، متجددة) بتفرق أكتر.",
              "The split says which fuel is the problem, and therefore which policy (switching power to gas, efficiency, renewables) matters most."] },
  run: function () {
    var L = latest("co2", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y = L.y, y0 = 2000;
    var parts = ["co2oil", "co2gas", "co2coal"];
    var deltas = parts.map(function (k) { var a = val(k, "EGY", y0), b = val(k, "EGY", y); return (a === null || b === null) ? null : b - a; });
    if (deltas.some(function (d) { return d === null; })) return { html: note(t("بيانات أحد الوقود غير متاحة.", "One fuel's data are missing.")) };
    var totDelta = val("co2", "EGY", y) - val("co2", "EGY", y0);
    var rows = parts.map(function (k, i) {
      return [esc(iname(k)), fmt(val(k, "EGY", y0), 1), fmt(val(k, "EGY", y), 1), sgn(deltas[i], 1),
              totDelta ? pct((deltas[i] / totDelta) * 100, 1) : "—"];
    });
    var biggest = parts[deltas.indexOf(Math.max.apply(null, deltas))];
    return {
      html: figs([[t("إجمالي الزيادة", "Total increase"), sgn(totDelta, 1), t("مليون طن", "Mt"), y0 + "→" + y],
                  [t("أكبر مساهم", "Largest contributor"), iname(biggest), "", sgn(deltas[parts.indexOf(biggest)], 1) + " " + t("مليون طن", "Mt")],
                  [t("مساهمة الغاز", "Gas contribution"), sgn(deltas[1], 1), t("مليون طن", "Mt"), pct((deltas[1] / totDelta) * 100, 1)],
                  [t("مساهمة النفط", "Oil contribution"), sgn(deltas[0], 1), t("مليون طن", "Mt"), pct((deltas[0] / totDelta) * 100, 1)]]) +
        tbl([t("الوقود", "Fuel"), t("2000", "2000"), String(y), t("التغير", "Change"), t("نصيبه من الزيادة", "Share of the rise")], rows),
      f: "Δ(k) = CO2(k," + y + ") − CO2(k," + y0 + ")\nΣ Δ = " + fmt(deltas[0] + deltas[1] + deltas[2], 1) + " Mt; total Δ = " + fmt(totDelta, 1) + " Mt",
      as: t("التفكيك جمعي: مجموع تغير الوقود الثلاثة لازم يساوي تغير الإجمالي. الفرق بينهم وبين الإجمالي هنا " + fmt(Math.abs(totDelta - (deltas[0] + deltas[1] + deltas[2])), 2) + " مليون طن، وده فحص اتساق.",
            "The split is additive: the three fuels' changes must sum to the total change. Here the difference is " + fmt(Math.abs(totDelta - (deltas[0] + deltas[1] + deltas[2])), 2) + " Mt, which is a consistency check."),
      cn: t("انبعاثات مصر زادت " + fmt(totDelta, 1) + " مليون طن بين " + y0 + " و" + y + "، وأكبر مساهم هو " + iname(biggest) + " بـ" + fmt(deltas[parts.indexOf(biggest)], 1) +
            " مليون طن. الغاز وحده أضاف " + pct((deltas[1] / totDelta) * 100, 1) + " من الزيادة، والنفط " + pct((deltas[0] / totDelta) * 100, 1) + ".",
            "Egypt's emissions rose " + fmt(totDelta, 1) + " million tons between " + y0 + " and " + y + ", and the largest contributor is " + iname(biggest) + " with " + fmt(deltas[parts.indexOf(biggest)], 1) +
            " million tons. Gas alone added " + pct((deltas[1] / totDelta) * 100, 1) + " of the increase and oil " + pct((deltas[0] / totDelta) * 100, 1) + ".")
    };
  }});

ana({ sec: "carbon", inds: ["co2", "tecons"],
  t: ["الانبعاثات ولا الطاقة: مين كبر أسرع؟", "Emissions or energy: which grew faster?"],
  s: ["معدل نمو الانبعاثات مقابل معدل نمو إجمالي الطاقة، من 2000 لآخر سنة مشتركة.", "Emissions growth against total energy growth, from 2000 to the latest common year."],
  ex: { what: ["بيحسب معدل نمو الانبعاثات ومعدل نمو إجمالي الطاقة في نفس الفترة، ويقارنهم.",
               "It computes emissions growth and total energy growth over the same window and compares them."],
        ana: ["زي ما تقارن زيادة فاتورة الكهرباء بزيادة عدد الأجهزة: لو الفاتورة زادت أسرع، يبقى الاستهلاك لكل جهاز زاد.",
              "Like comparing a bill increase with an increase in the number of appliances: if the bill grew faster, each appliance is using more."],
        where: ["EIA، السلسلتان <code>4008-8</code> و<code>44-2</code> لمصر.", "EIA series <code>4008-8</code> and <code>44-2</code> for Egypt."],
        why: ["لو الانبعاثات بتزيد أسرع من الطاقة، فالمزيج بيتحول لوقود أنضف أقل — أو العكس. الرقم بيقول الاتجاه بسرعة.",
              "If emissions grow faster than energy, the mix is shifting to dirtier fuel, or the reverse. The figure shows the direction quickly."] },
  run: function () {
    var L = latest("tecons", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y = L.y, gc = grow("co2", "EGY", 2000, y), ge = grow("tecons", "EGY", 2000, y);
    if (gc === null || ge === null) return { html: note(t("السنوات المطلوبة غير متاحة.", "The needed years are not available.")) };
    return {
      html: figs([[t("نمو الانبعاثات", "Emissions growth"), sgn(gc * 100, 2) + "%", t("في السنة", "per year"), "2000→" + y],
                  [t("نمو الطاقة", "Energy growth"), sgn(ge * 100, 2) + "%", t("في السنة", "per year"), "2000→" + y],
                  [t("الفرق", "Difference"), sgn((gc - ge) * 100, 2) + "%", t("نقطة", "points"), t("محسوب", "computed")]]),
      f: "g = (V(" + y + ")/V(2000))^(1/" + (y - 2000) + ") − 1\nemissions: " + (gc * 100).toFixed(3) + "%   energy: " + (ge * 100).toFixed(3) + "%",
      as: t("نفس الفترة للاتنين. الفرق بين المعدلين بيعكس تغير التركيبة، ومش بيعزل أثر الكفاءة لوحدها.",
            "Same window for both. The gap between the rates reflects the change in mix and does not isolate efficiency alone."),
      cn: t("الانبعاثات نمت " + sgn(gc * 100, 2) + "% في السنة وإجمالي الطاقة " + sgn(ge * 100, 2) + "% بين 2000 و" + y + "، يعني " +
            (gc > ge ? "المزيج اتحول لوقود أكتر كربوناً" : "المزيج اتحول لوقود أقل كربوناً أو الكفاءة تحسنت") + ".",
            "Emissions grew " + sgn(gc * 100, 2) + "% a year and total energy " + sgn(ge * 100, 2) + "% between 2000 and " + y + ", so " +
            (gc > ge ? "the mix shifted towards more carbon-intensive fuel" : "the mix shifted towards less carbon-intensive fuel or efficiency improved") + ".")
    };
  }});

ana({ sec: "carbon", inds: ["co2", "tecons", "gascons_mtoe"],
  t: ["الغاز مقابل كثافة الكربون: ارتباط بين الدول", "Gas against carbon intensity: a cross-country association"],
  s: ["معامل ارتباط بين حصة الغاز من الطاقة وكثافة الكربون في آخر سنة، على الدول الاثنتي عشرة.", "The correlation between the gas share of energy and carbon intensity in the latest year, across the twelve countries."],
  ex: { what: ["بيرتب زوجين لكل دولة: حصة الغاز من الطاقة، وكثافة الكربون، ويحسب معامل ارتباط بيرسون بينهم.",
               "For each country it pairs the gas share of energy with carbon intensity and computes the Pearson correlation between them."],
        ana: ["زي ما تلاحظ إن البيوت اللي بتستخدم غاز أكتر بتدفع أقل في التدفئة: العلاقة موجودة، لكنها مش دليل إن الغاز هو السبب لوحده.",
              "Like noticing that houses using more gas spend less on heating: the association exists, but it is not proof that gas alone is the cause."],
        where: ["EIA، السلاسل <code>26-2</code> (MTOE) و<code>44-2</code> و<code>4008-8</code> لكل دولة في آخر سنة عندها.",
               "EIA series <code>26-2</code> (MTOE), <code>44-2</code> and <code>4008-8</code> for each country at its latest year."],
        why: ["بيوضح إن تركيب الطاقة بيفسر جزء كبير من فرق الانبعاثات، ومش بيقول إنه السبب الوحيد.",
              "It shows that the energy mix explains much of the emissions gap, without claiming it is the only cause."] },
  run: function () {
    var pairs = [], rows = [];
    CTC.forEach(function (c) {
      var L = latest("tecons", c);
      if (!L) return;
      var g = ratio("gascons_mtoe", "tecons", c, L.y), i = ratio("co2", "tecons", c, L.y);
      if (g === null || i === null) return;
      pairs.push([g, i]);
      rows.push([esc(cname(c)), pct(g * 100, 1), fmt(i, 2), String(L.y)]);
    });
    if (pairs.length < 4) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var r = pearson(pairs);
    return {
      html: figs([[t("معامل الارتباط", "Correlation"), r === null ? "—" : fmt(r, 2), "", "Pearson"],
                  [t("عدد الدول", "Countries"), String(pairs.length), "", ""],
                  [t("الاتجاه", "Direction"), r === null ? "—" : (r < 0 ? t("عكسي", "negative") : t("طردي", "positive")), "", ""]]) +
        tbl([t("الدولة", "Country"), t("حصة الغاز", "Gas share"), t("كثافة الكربون", "Carbon intensity"), t("السنة", "Year")], rows),
      f: "r = Pearson( gas_share(c), carbon_intensity(c) ) over " + pairs.length + " countries = " + (r === null ? "—" : r.toFixed(3)),
      as: t("الارتباط محسوب على مقطع عرضي لسنة واحدة، وكل دولة بسنتها. الارتباط مش سببية، وعدد الدول صغير فالمعامل حساس لأي دولة شاذة.",
            "The correlation is a cross-section for one year, each country at its own year. Correlation is not causation, and with few countries the coefficient is sensitive to any outlier."),
      cn: t("معامل الارتباط بين حصة الغاز وكثافة الكربون " + (r === null ? "—" : fmt(r, 2)) + " على " + pairs.length +
            " دولة، أي علاقة " + (r === null ? "" : (r < 0 ? "عكسية: كل ما حصة الغاز كبرت، الكثافة صغرت" : "طردية في هذه العينة")) +
            ". ده وصف لعلاقة في سنة واحدة، ومش دليل سببية.",
            "The correlation between the gas share and carbon intensity is " + (r === null ? "—" : fmt(r, 2)) + " across " + pairs.length +
            " countries, a " + (r === null ? "" : (r < 0 ? "negative relation: a larger gas share goes with lower intensity" : "positive relation in this sample")) +
            ". It describes one year's association, not proof of cause.")
    };
  }});

ana({ sec: "carbon", inds: ["co2"],
  t: ["مصر والسعودية: الانبعاثات", "Egypt and Saudi Arabia: emissions"],
  s: ["نسبة انبعاثات السعودية لمصر، وتغير النسبة من 2000.", "Saudi emissions relative to Egypt's, and how the ratio changed since 2000."],
  ex: { what: ["بيقسم انبعاثات السعودية على انبعاثات مصر في آخر سنة مشتركة، ويقارن النسبة بسنة 2000.",
               "It divides Saudi emissions by Egypt's in the latest common year and compares that ratio with 2000."],
        ana: ["زي ما تقارن فاتورة كهرباء بيتين: النسبة بتقول الفرق في الحجم، مش الفرق في السلوك.",
              "Like comparing two households' electricity bills: the ratio shows the size difference, not a difference in behaviour."],
        where: ["EIA، سلسلة <code>4008-8</code> للبلدين.", "EIA series <code>4008-8</code> for both countries."],
        why: ["الدولتان أكبر اقتصادين في المنطقة تقريباً، والفرق بينهم في الانبعاثات بيحدد شكل أي التزام مناخي إقليمي.",
              "The two are among the region's largest economies, and the gap in their emissions shapes any regional climate commitment."] },
  run: function () {
    var ys = years("co2", "EGY").filter(function (y) { return val("co2", "SAU", y) !== null; });
    if (!ys.length) return { html: note(t("لا توجد سنة مشتركة.", "No common year.")) };
    var y = ys[ys.length - 1], r1 = val("co2", "SAU", y) / val("co2", "EGY", y);
    var r0 = (val("co2", "SAU", 2000) && val("co2", "EGY", 2000)) ? val("co2", "SAU", 2000) / val("co2", "EGY", 2000) : null;
    return {
      html: figs([[t("السعودية " + y, "Saudi " + y), fmt(val("co2", "SAU", y), 1), t("مليون طن", "Mt"), "4008-8 · " + y],
                  [t("مصر " + y, "Egypt " + y), fmt(val("co2", "EGY", y), 1), t("مليون طن", "Mt"), "4008-8 · " + y],
                  [t("النسبة " + y, "Ratio " + y), "×" + fmt(r1, 2), "", "SAU ÷ EGY"],
                  [t("النسبة 2000", "Ratio 2000"), r0 === null ? "—" : "×" + fmt(r0, 2), "", "SAU ÷ EGY"]]),
      f: "ratio(y) = CO2(SAU, y) ÷ CO2(EGY, y)\n" + y + ": " + fmt(val("co2", "SAU", y), 1) + " ÷ " + fmt(val("co2", "EGY", y), 1) + " = " + r1.toFixed(2),
      as: t("نفس السنة ونفس المصدر. الانبعاثات من الوقود فقط، فمفيش مقارنة مع انبعاثات صناعية غير وقودية.",
            "Same year and source. Emissions cover fuels only, so non-fuel industrial emissions are outside the comparison."),
      cn: t("انبعاثات السعودية " + fmt(r1, 2) + " ضعف انبعاثات مصر في " + y + (r0 !== null ? "، مقابل " + fmt(r0, 2) + " ضعف في 2000" : "") +
            "، يعني الفجوة " + (r0 !== null && r1 > r0 ? "اتسعت" : "ضاقت") + ".",
            "Saudi emissions are " + fmt(r1, 2) + " times Egypt's in " + y + (r0 !== null ? ", against " + fmt(r0, 2) + " times in 2000" : "") +
            ", so the gap has " + (r0 !== null && r1 > r0 ? "widened" : "narrowed") + ".")
    };
  }});

ana({ sec: "carbon", inds: ["co2"],
  t: ["أكبر قفزة سنوية في الانبعاثات", "The largest yearly jump in emissions"],
  s: ["أكبر زيادة وأكبر نقص بين سنة واللي قبلها، ونسبتهما.", "The largest rise and fall between consecutive years, and their size."],
  ex: { what: ["بيمشي على سلسلة الانبعاثات سنة بسنة، ويطلع أكبر زيادة وأكبر نقص ونسبتهم.",
               "It walks the emissions series year by year and reports the largest rise and fall with their shares."],
        ana: ["زي ما تلاحظ أكبر شهر زادت فيه فاتورة الكهرباء وأكبر شهر نزلت: بيقول فين حصل تغير مفاجئ.",
              "Like noticing the month your electricity bill jumped most and the month it fell most: it shows where a sudden change happened."],
        where: ["EIA، سلسلة <code>4008-8</code> لمصر.", "EIA series <code>4008-8</code> for Egypt."],
        why: ["القفزات الكبيرة بترتبط عادة بأزمة اقتصادية أو تحول وقود، والرقم بيحدد السنة اللي تستاهل سؤال.",
              "Large jumps usually track an economic shock or a fuel switch, and the number identifies the year worth asking about."] },
  run: function () {
    var ys = years("co2", "EGY");
    if (ys.length < 5) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var up = null, dn = null;
    for (var i = 1; i < ys.length; i++) {
      var p = val("co2", "EGY", ys[i - 1]), v = val("co2", "EGY", ys[i]);
      if (p === null || v === null || !p) continue;
      var d = v - p, r = d / p;
      if (!up || d > up.d) up = { y: ys[i], d: d, r: r };
      if (!dn || d < dn.d) dn = { y: ys[i], d: d, r: r };
    }
    return {
      html: figs([[t("أكبر زيادة", "Largest rise"), sgn(up.d, 1), t("مليون طن", "Mt"), t("في " + up.y, "in " + up.y)],
                  [t("نسبتها", "Its size"), sgn(up.r * 100, 1) + "%", "", up.y - 1 + "→" + up.y],
                  [t("أكبر نقص", "Largest fall"), sgn(dn.d, 1), t("مليون طن", "Mt"), t("في " + dn.y, "in " + dn.y)],
                  [t("نسبته", "Its size"), sgn(dn.r * 100, 1) + "%", "", dn.y - 1 + "→" + dn.y]]),
      f: "Δ(y) = V(y) − V(y−1)\nmax = " + fmt(up.d, 1) + " at " + up.y + "\nmin = " + fmt(dn.d, 1) + " at " + dn.y,
      as: t("الفرق السنوي بيتأثر بمراجعات التقدير كمان، فالقفزة ممكن تكون تصحيح بيانات مش تغيراً فعلياً.",
            "A year-on-year difference is also sensitive to revisions, so a jump can be a data correction rather than a real change."),
      cn: t("أكبر زيادة في الانبعاثات " + fmt(up.d, 1) + " مليون طن في " + up.y + " (" + sgn(up.r * 100, 1) + "%)، وأكبر نقص " + fmt(Math.abs(dn.d), 1) +
            " في " + dn.y + " (" + sgn(dn.r * 100, 1) + "%).",
            "The largest rise in emissions was " + fmt(up.d, 1) + " million tons in " + up.y + " (" + sgn(up.r * 100, 1) + "%), the largest fall " + fmt(Math.abs(dn.d), 1) +
            " in " + dn.y + " (" + sgn(dn.r * 100, 1) + "%).")
    };
  }});
