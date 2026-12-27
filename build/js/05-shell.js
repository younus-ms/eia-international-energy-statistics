/* ============================================================================
   Part 5: the numbered analyses, the sources screen, and the wiring
   ========================================================================== */
var SECS = [], ANA = [];
function sec(id, ar, en) { SECS.push({ id: id, ar: ar, en: en }); }
function ana(o) { o.n = ANA.length + 1; ANA.push(o); return o; }
function secName(id) { for (var i = 0; i < SECS.length; i++) if (SECS[i].id === id) return t(SECS[i].ar, SECS[i].en); return ""; }

/*__ANALYSES__*/

function anaBody(a) {
  var r = a.run();
  var h = r.html || "";
  if (r.f) h += formula(r.f);
  if (r.as) h += cap("<b>" + t("الافتراض", "Assumption") + ":</b> " + r.as);
  if (r.cn) h += concl(r.cn);
  return h;
}
function anaExplain(a) {
  var e = a.ex;
  if (!e) return "";
  return '<details class="explain"><summary>' + t("شرح مبسط", "Plain explanation") + '</summary><div class="ex-body">' +
    '<p><span class="ex-l">' + t("ما الذي يقيسه", "What it measures") + "</span>" + t(e.what[0], e.what[1]) + "</p>" +
    '<p><span class="ex-l">' + t("مثال من الحياة", "An everyday analogy") + "</span>" + t(e.ana[0], e.ana[1]) + "</p>" +
    '<p><span class="ex-l">' + t("من أين تأتي الأرقام", "Where the numbers come from") + "</span>" +
      (e.where ? t(e.where[0], e.where[1]) : provInline(a.inds)) + "</p>" +
    '<p><span class="ex-l">' + t("لماذا يهم", "Why it matters") + "</span>" + t(e.why[0], e.why[1]) + "</p>" +
    "</div></details>";
}
function provInline(inds) {
  if (!inds || !inds.length) return "";
  return inds.map(function (c) {
    var L = latest(c, "EGY");
    return nd(c) + " (" + esc(iname(c)) + (L ? ", " + t("آخر سنة ", "latest ") + L.y : "") + ")";
  }).join(" · ") + " · " + esc(t(META.publisher_ar, META.publisher_en));
}
function anaCard(a) {
  var lbl = t("نسخ رابط التحليل ", "Copy link to analysis ");
  return '<section class="ana" id="a' + a.n + '" data-n="' + a.n + '" data-sec="' + a.sec + '">' +
    '<div class="ana-h"><span class="ana-n" aria-hidden="true">' + a.n + "</span>" +
    '<div><h4 class="ana-t">' + esc(t(a.t[0], a.t[1])) + "</h4>" +
    '<div class="ana-s">' + esc(t(a.s[0], a.s[1])) + "</div></div>" +
    '<button type="button" class="ana-link" data-copy="' + a.n + '" title="' + esc(lbl + a.n) + '" aria-label="' + esc(lbl + a.n) + '">' +
    t("رابط", "Link") + "</button></div>" +
    '<div class="ana-b">' + anaBody(a) + "</div>" + anaExplain(a) + "</section>";
}
function normQ(s) {
  return String(s || "").toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
    .replace(/\s+/g, " ").trim();
}
function viewAnalyses() {
  var h = "<h2>" + t("التحليلات المرقّمة", "Numbered analyses") + "</h2>" +
    '<p class="lede">' + t("كل تحليل بيحسب أرقامه من اللقطة المخزّنة، وبيعرض المعادلة والافتراض والخلاصة. مفيش استنتاج عن الأسباب.",
      "Each analysis computes its figures from the stored snapshot and shows the formula, the assumption and the conclusion. None of them infers causes.") + "</p>" + ex("screen:analyses");
  h += '<div class="card"><div class="controls"><div class="ctl-row"><div class="fld" style="flex:1 1 320px">' +
    '<label for="anaQ">' + t("ابحث في التحليلات", "Search the analyses") + '</label>' +
    '<input id="anaQ" type="search" value="' + esc(state.anaQ) + '" placeholder="' +
    esc(t("مثال: غاز، كهرباء، انبعاثات، 12", "e.g. gas, power, emissions, 12")) + '" style="width:100%"></div></div>' +
    '<div class="ctl-notes">' + ex("ctl:export") + "</div></div>";
  h += '<div class="toc">';
  SECS.forEach(function (s) {
    var list = ANA.filter(function (a) { return a.sec === s.id; });
    if (!list.length) return;
    h += '<div class="toc-s"><div class="toc-h">' + esc(t(s.ar, s.en)) + " · " + list.length + "</div><div class=\"toc-l\">" +
      list.map(function (a) { return '<a href="#a' + a.n + '" data-goto="' + a.n + '"><span class="toc-n">' + a.n + "</span>" + esc(t(a.t[0], a.t[1])) + "</a>"; }).join("") +
      "</div></div>";
  });
  h += "</div></div>";
  SECS.forEach(function (s) {
    var list = ANA.filter(function (a) { return a.sec === s.id; });
    if (!list.length) return;
    h += '<div class="sec-h"><h3>' + esc(t(s.ar, s.en)) + "</h3><span><bdi>" + list[0].n + "–" + list[list.length - 1].n + "</bdi></span></div>";
    list.forEach(function (a) {
      a._q = normQ([a.n, a.t[0], a.t[1], a.s[0], a.s[1], (a.inds || []).join(" ")].join(" "));
      h += anaCard(a);
    });
  });
  return h;
}
function applyAnaFilter() {
  var q = normQ(state.anaQ);
  ANA.forEach(function (a) {
    var card = el("a" + a.n); if (!card) return;
    var show = !q || (a._q && a._q.indexOf(q) >= 0);
    card.style.display = show ? "" : "none";
  });
  document.querySelectorAll(".sec-h").forEach(function (sh) {
    var nx = sh.nextElementSibling, any = false;
    while (nx && nx.classList && nx.classList.contains("ana")) {
      if (nx.style.display !== "none") any = true;
      nx = nx.nextElementSibling;
    }
    sh.style.display = any ? "" : "none";
  });
}

/* ---------------- sources & method ---------------- */
function viewSources() {
  var vals = 0, inds = CODES.length;
  CODES.forEach(function (c) { CTC.forEach(function (k) { vals += years(c, k).length; }); });
  var h = "<h2>" + t("المصادر والمنهج", "Sources and method") + "</h2>" +
    '<p class="lede">' + t("مين نشر البيانات، إزاي اتسحبت، وإيه اللي هي مش بتقوله.", "Who published the data, how it was downloaded, and what it does not say.") + "</p>" +
    ex("screen:sources");
  h += '<div class="card"><h3>' + t("المصدر", "The source") + "</h3>" +
    '<ul class="assump">' +
    '<li><span class="k">' + t("الناشر", "Publisher") + '</span><span class="val">' + esc(t(META.publisher_ar, META.publisher_en)) + "</span></li>" +
    '<li><span class="k">' + t("مجموعة البيانات", "Dataset") + '</span><span class="val">' + esc(t(META.dataset_ar, META.dataset_en)) + "</span></li>" +
    '<li><span class="k">' + t("البوابة", "Portal") + '</span><span class="val"><a href="' + esc(META.portal) + '" target="_blank" rel="noopener">' + esc(META.portal) + "</a></span></li>" +
    '<li><span class="k">' + t("ملف التحميل المستخدم", "Download file used") + '</span><span class="val"><a href="' + esc(META.download) + '" target="_blank" rel="noopener">' + esc(META.download) + "</a></span></li>" +
    '<li><span class="k">' + t("الترخيص", "Licence") + '</span><span class="val">' + esc(META.licence) + "</span></li>" +
    '<li><span class="k">' + t("إصدار البيانات", "Dataset version") + '</span><span class="val">' + esc(META.dataset_version) + "</span></li>" +
    '<li><span class="k">' + t("تاريخ سحب اللقطة", "Snapshot downloaded") + '</span><span class="val">' + esc(META.retrieved_utc) + "</span></li>" +
    '<li><span class="k">' + t("حجم اللقطة", "Snapshot size") + '</span><span class="val">' + inds + " " + t("مؤشراً · ", "indicators · ") + CTC.length + " " + t("دولة · ", "countries · ") + vals + " " + t("قيمة", "values") + "</span></li>" +
    "</ul>" + ex("method:source") +
    note(t("<b>الترخيص:</b> " + esc(t(META.licence_note_ar, META.licence_note_en)) +
           " <a href=\"" + esc(META.licence_url) + "\" target=\"_blank\" rel=\"noopener\">EIA Copyright &amp; Reuse</a>",
           "<b>Licence:</b> " + esc(t(META.licence_note_ar, META.licence_note_en)) +
           " <a href=\"" + esc(META.licence_url) + "\" target=\"_blank\" rel=\"noopener\">EIA Copyright &amp; Reuse</a>")) + "</div>";

  var list = CODES.map(function (c) {
    var i = IND[c], cv = coverage(c, "EGY");
    return '<div class="ind-row"><div><b>' + esc(i.en) + '</b><div class="prov">' + nd(c) + " · EIA " + nd(i.eia) + " · " + esc(i.unit_en) +
      '</div><div class="prov">' + esc(i.ar) + "</div></div>" +
      '<div class="prov">' + t("السنوات", "Years") + ": " + i.y0 + "–" + i.y1 + "<br>" +
      t("قيم لمصر", "Egypt values") + ": " + cv.n + "<br>" +
      t("سنوات ناقصة", "Missing years") + ": " + (cv.missing.length ? cv.missing.join(", ") : t("لا يوجد", "none")) + "</div>" +
      '<div class="prov">' + esc(t(i.note_ar, i.note_en)) +
      (i.series_id_example ? "<br><code>" + esc(i.series_id_example) + "</code>" : "") + "</div></div>";
  }).join("");
  h += '<div class="card"><h3>' + t("المؤشرات المستخدمة كما تسميها الوكالة", "The indicators, as EIA names them") + "</h3>" +
    '<div class="ind-list">' + list + "</div>" +
    cap(t("الأسماء الرسمية منقولة كما هي من EIA، والأسماء العربية ترجمة هذا البرنامج. كل صف بيقول كود السلسلة ومثالاً على معرّفها الكامل، والسنوات المتاحة لمصر.",
          "Official names are copied from EIA as they are; the Arabic names are this app's translation. Each row gives the series code and an example of its full identifier, plus the years available for Egypt.")) + "</div>";

  h += '<div class="card"><h3>' + t("إزاي اتسحبت البيانات", "How the data were downloaded") + "</h3>" +
    "<p>" + t("البرنامج نزّل ملف EIA المجمّع الرسمي (INTL.zip، داخله INTL.txt، سجل JSON لكل سلسلة)، وقرأ منه السلسلة السنوية المطابقة لكل مؤشر: نفس كود المنتج والنشاط، نفس الوحدة، ونفس كود الدولة. بعدها خزّن القيم في الملف نفسه. مفيش أي طلب شبكة وقت التشغيل.",
      "The app downloaded EIA's official bulk file (INTL.zip, containing INTL.txt, one JSON record per series) and read the annual series matching each indicator: same product and activity code, same unit, same country code. The values were then stored inside this file. There is no network request at run time.") + "</p>" +
    formula("GET " + META.download + "        ->  INTL.zip  ->  INTL.txt\n\n" +
            "each record:  {\"series_id\": \"INTL.53-1-EGY-TBPD.A\", \"geography\": \"EGY\",\n" +
            "               \"f\": \"A\", \"units\": \"thousand barrels per day\",\n" +
            "               \"data\": [[\"2025\", 607.812], ...]}\n\n" +
            "match rule:  series_id = INTL.<product>-<activity>-<country>-<unit>.A\n" +
            "             keep f == \"A\" and geography in the twelve country codes\n" +
            "             values \"--\" are dropped, never filled") +
    cap(t("ده الشكل الفعلي للسجل في الملف، ومثال حقيقي لإنتاج مصر من السوائل سنة 2025. أي حد يقدر ينزّل نفس الملف ويعيد نفس الأرقام.",
          "This is the actual record shape in the file, with a real example: Egypt's liquids production in 2025. Anyone can download the same file and reproduce the same numbers.")) + "</div>";

  h += '<div class="card"><h3>' + t("حدود لازم تعرفها", "Limits you should know") + "</h3>" +
    '<ul class="plain">' +
    "<li>" + t("<b>تقديرات مش إحصاء رسمي:</b> EIA تقول صريح إن بيانات الطاقة الدولية مش مجموعة بمسوحها، وإنها مقدّرة من مصادر حكومية وتجارية، وماينفعش تتاخد كإحصاء حكومي أمريكي رسمي. فهي أفضل تقدير متاح، ومش عدّ دقيق.",
               "<b>Estimates, not official statistics:</b> EIA says plainly that its international data are not collected through its own surveys, are estimated from government and commercial sources, and should not be regarded as official U.S. government statistics. They are the best available estimate, not an exact count.") + "</li>" +
    "<li>" + t("<b>مفيش أسعار في هذه المجموعة:</b> إحصاءات الطاقة الدولية عند EIA مافيها سلاسل أسعار. الأسعار موجودة في مجموعات EIA الأمريكية وأسعار السبوت، وهي مصدر مختلف ومش مستخدم هنا. فمفيش أي تحليل سعر في البرنامج، والبيانات ماتسمحش بيه.",
               "<b>No prices in this dataset:</b> EIA's International Energy Statistics carry no price series. Prices live in EIA's U.S. and spot-price datasets, which are a different source and are not used here. So the app has no price analysis, and the data do not support one.") + "</li>" +
    "<li>" + t("<b>مفيش احتياطيات نفط أو غاز:</b> الملف فيه احتياطيات فحم فقط (سلسلة <code>7-6</code>). احتياطيات النفط والغاز مش في هذه المجموعة، فمفيش أي رقم احتياطي نفطي في البرنامج.",
               "<b>No oil or gas reserves:</b> the file carries coal reserves only (series <code>7-6</code>). Oil and gas proved reserves are not in this dataset, so the app has no oil or gas reserve figure.") + "</li>" +
    "<li>" + t("<b>سلسلتان بنفس الأرقام:</b> «استهلاك المنتجات النفطية المكررة» (<code>54-2</code>) طابقت «استهلاك النفط والسوائل الأخرى» (<code>5-2</code>) بالضبط في كل سنة ولكل الدول، فاتعرضت مرة واحدة بس. التحليل 12 بيوضح الفحص.",
               "<b>Two series with identical numbers:</b> “refined petroleum products consumption” (<code>54-2</code>) matched “petroleum and other liquids consumption” (<code>5-2</code>) exactly in every year and country, so it is shown once only. Analysis 12 shows the check.") + "</li>" +
    "<li>" + t("<b>احتياطيات الفحم بتتعدل بقفزات:</b> السلسلة تبدأ 2008، وفيها قفزات كبيرة بين سنة وسنة (مراجعات محاسبية، مش حفر جديد). التحليل 43 بيعرض القفزات بالأرقام.",
               "<b>Coal reserves move in steps:</b> the series starts in 2008 and jumps sharply between years (accounting revisions, not new drilling). Analysis 43 shows the steps with numbers.") + "</li>" +
    "<li>" + t("<b>سنوات مختلفة:</b> آخر سنة متاحة 2025 لمعظم السلاسل، و2024 لإجمالي الطاقة، و2000 هو أول سنة لتوليد الكهرباء حسب الوقود في هذا الملف. أي مقارنة بتذكر سنة كل رقم.",
               "<b>Different years:</b> the latest year is 2025 for most series, 2024 for total energy, and 2000 is the first year for fuel-specific generation in this file. Every comparison names each number's year.") + "</li>" +
    "<li>" + t("<b>مفيش سكان ولا ناتج محلي:</b> المجموعة مافيها عدد سكان ولا ناتج، فمفيش أي رقم للفرد ولا كثافة لكل وحدة ناتج. البرنامج مابيخترعش مقام من بره المصدر.",
               "<b>No population or GDP:</b> the dataset carries neither, so there is no per-person or per-unit-of-output figure. The app does not import a denominator from outside the source.") + "</li>" +
    "<li>" + t("<b>انبعاثات الوقود فقط:</b> سلسلة <code>4008-8</code> انبعاثات من حرق الوقود الأحفوري، ومش شاملة الزراعة وتغير استخدام الأراضي.",
               "<b>Fossil-fuel emissions only:</b> series <code>4008-8</code> covers emissions from burning fossil fuels, not agriculture or land-use change.") + "</li>" +
    "<li>" + t("<b>مفيش سبب:</b> البرنامج بيوصف وبيحسب، ومابيقولش إن حاجة سببت حاجة. ارتباط رقمين مش دليل إن واحد سبب التاني.",
               "<b>No causes:</b> the app describes and computes; it does not say one thing caused another. Two numbers moving together is not evidence of cause.") + "</li>" +
    "</ul>" + ex("method:limits") + "</div>";

  h += '<div class="card"><h3>' + t("تحقق بنفسك", "Check it yourself") + "</h3>" +
    "<p>" + t("أي رقم في البرنامج تقدر تتأكد منه: نزّل نفس الملف، افتح السلسلة اللي كودها مكتوب تحت الرقم، ودوّر على الدولة والسنة. جدول التغطية في صفحة النظرة العامة بيقول أي سنين موجودة.",
      "Any number in the app can be checked: download the same file, open the series whose code is printed under the figure, and find the country and year. The coverage table on the overview screen says which years exist.") + "</p>" +
    '<div class="ctl-notes"><button type="button" class="dl" data-csv="sources">' + t("تنزيل كل البيانات CSV", "Download all data as CSV") + "</button></div></div>";
  return h;
}

/* ---------------- CSV builders ---------------- */
function csvRows(which) {
  var rows = [];
  if (which === "overview") {
    var out = [["indicator_code", "eia_code", "indicator_ar", "indicator_en", "unit", "latest_year", "latest_value", "first_year", "years_with_value", "missing_years"]];
    CODES.forEach(function (c) {
      var L = latest(c, "EGY"), cv = coverage(c, "EGY");
      out.push([c, IND[c].eia, IND[c].ar, IND[c].en, IND[c].unit_en, L ? L.y : "", L ? L.v : "", cv.y0 === null ? "" : cv.y0, cv.n, cv.missing.length]);
    });
    return out;
  }
  if (which === "sources") {
    rows.push(["indicator_code", "eia_code", "indicator_ar", "indicator_en", "unit", "country", "year", "value", "series_id"]);
    CODES.forEach(function (c) {
      CTC.forEach(function (k) {
        years(c, k).forEach(function (y) { rows.push([c, IND[c].eia, IND[c].ar, IND[c].en, IND[c].unit_en, k, y, val(c, k, y), IND[c].series_id_example]); });
      });
    });
    return rows;
  }
  if (which === "series") {
    var from = state.from || IND[state.ind].y0;
    rows.push(["indicator_code", "indicator_en", "country", "year", "value"]);
    CTC.filter(function (c) { return state.sel[c]; }).forEach(function (k) {
      years(state.ind, k).forEach(function (y) { if (y >= from) rows.push([state.ind, IND[state.ind].en, k, y, val(state.ind, k, y)]); });
    });
    return rows;
  }
  if (which === "compare") {
    rows.push(["indicator_code", "indicator_en", "country", "latest_year", "latest_value", "years_available"]);
    rankAt(state.ind, 9999).forEach(function (r) { rows.push([state.ind, IND[state.ind].en, r.cty, r.y, r.v, coverage(state.ind, r.cty).n]); });
    return rows;
  }
  if (which === "sim" && state.sim.mode === "share") {
    var ctyS = state.sim.cty, numS = state.sim.num, denS = state.sim.den;
    var ybS = simBaseYear(numS, denS, ctyS);
    rows.push(["numerator", "denominator", "country", "year", "numerator_value", "denominator_value", "share_pct", "kind"]);
    if (ybS !== null) {
      var hnS = histRate(numS, ctyS), hdS = histRate(denS, ctyS);
      var rnS = state.sim.rateN === null || state.sim.rateN === undefined ? (hnS ? hnS.r : 0) : state.sim.rateN;
      var rdS = state.sim.rateD === null || state.sim.rateD === undefined ? (hdS ? hdS.r : 0) : state.sim.rateD;
      var N0S = val(numS, ctyS, ybS), D0S = val(denS, ctyS, ybS);
      for (var yS = ybS; yS <= state.sim.horizon; yS++) {
        var nS = N0S * Math.pow(1 + rnS, yS - ybS), dS = D0S * Math.pow(1 + rdS, yS - ybS);
        rows.push([numS, denS, ctyS, yS, nS, dS, dS ? (nS / dS * 100).toFixed(4) : "", yS === ybS ? "measured" : "projection"]);
      }
    }
    return rows;
  }
  if (which === "sim" && state.sim.mode === "cross") {
    var ctyC = state.sim.cty, aC = state.sim.indA, bC = state.sim.indB;
    var ybC = simBaseYear(aC, bC, ctyC);
    rows.push(["first", "second", "country", "year", "first_value", "second_value", "difference", "kind"]);
    if (ybC !== null) {
      var haC = histRate(aC, ctyC), hbC = histRate(bC, ctyC);
      var raC = state.sim.rateA === null || state.sim.rateA === undefined ? (haC ? haC.r : 0) : state.sim.rateA;
      var rbC = state.sim.rateB === null || state.sim.rateB === undefined ? (hbC ? hbC.r : 0) : state.sim.rateB;
      var A0C = val(aC, ctyC, ybC), B0C = val(bC, ctyC, ybC);
      for (var yC = ybC; yC <= state.sim.horizon; yC++) {
        var vaC = A0C * Math.pow(1 + raC, yC - ybC), vbC = B0C * Math.pow(1 + rbC, yC - ybC);
        rows.push([aC, bC, ctyC, yC, vaC, vbC, vaC - vbC, yC === ybC ? "measured" : "projection"]);
      }
    }
    return rows;
  }
  if (which === "sim") {
    var code = state.sim.ind, cty = state.sim.cty, L = latest(code, cty);
    var hr2 = histRate(code, cty);
    var rate = state.sim.rate === null || state.sim.rate === undefined ? (hr2 ? hr2.r : 0) : state.sim.rate;
    var pr = project(code, cty, state.sim.horizon, rate);
    rows.push(["indicator_code", "indicator_en", "country", "year", "measured", "projection", "rate_per_year_pct"]);
    pr.pts.forEach(function (p) {
      rows.push([code, IND[code].en, cty, p[0], val(code, cty, p[0]) === null ? "" : val(code, cty, p[0]), p[0] === L.y ? "" : p[1], (rate * 100).toFixed(3)]);
    });
    return rows;
  }
  return rows;
}
function view() {
  switch (state.screen) {
    case "series": return viewSeries();
    case "compare": return viewCompare();
    case "simulate": return viewSimulate();
    case "analyses": return viewAnalyses();
    case "sources": return viewSources();
    default: return viewOverview();
  }
}
var ERRORS = [];
window.addEventListener("error", function (e) { ERRORS.push(String(e.message || e.error || "error")); });

function render() {
  renderHead();
  renderTabs();
  var v = el("view");
  v.innerHTML = view();
  renderFoot();
  if (state.screen === "analyses") {
    applyAnaFilter();
    var q = el("anaQ");
    if (q) {
      q.addEventListener("input", function () { state.anaQ = q.value; applyAnaFilter(); });
    }
    if (state.jump) {
      var card = el("a" + state.jump);
      if (card) setTimeout(function () { card.scrollIntoView({ block: "start" }); }, 30);
      state.jump = null;
    }
  }
  setHash();
}

/* ---------------- events ---------------- */
document.addEventListener("click", function (ev) {
  var b = ev.target.closest ? ev.target.closest("[data-tab],[data-lang],[data-cty],[data-csv],[data-goto],[data-copy]") : null;
  if (!b) return;
  if (b.hasAttribute("data-tab")) { state.screen = b.getAttribute("data-tab"); render(); window.scrollTo(0, 0); return; }
  if (b.hasAttribute("data-lang")) { setLang(b.getAttribute("data-lang")); return; }
  if (b.hasAttribute("data-cty")) {
    var c = b.getAttribute("data-cty");
    if (c === "EGY") { state.sel.EGY = true; }
    else state.sel[c] = !state.sel[c];
    var any = CTC.some(function (k) { return k !== "EGY" && state.sel[k]; });
    if (!any) state.sel.EGY = true;
    render(); return;
  }
  if (b.hasAttribute("data-csv")) {
    var w = b.getAttribute("data-csv");
    var nm = "eia-" + w + "-" + new Date().toISOString().slice(0, 10) + ".csv";
    csvDownload(nm, csvRows(w));
    return;
  }
  if (b.hasAttribute("data-goto")) {
    var n = b.getAttribute("data-goto");
    var card2 = el("a" + n);
    if (card2) { card2.scrollIntoView({ block: "start" }); }
    return;
  }
  if (b.hasAttribute("data-copy")) {
    var nn = b.getAttribute("data-copy");
    var url = location.href.split("#")[0] + "#a" + nn;
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function () { toast(t("تم نسخ الرابط", "Link copied")); }, function () { toast(url); });
    else toast(url);
    return;
  }
});
document.addEventListener("change", function (ev) {
  var x = ev.target;
  if (x.id === "indSel") { state.ind = x.value; state.from = undefined; render(); return; }
  if (x.id === "indSelC") { state.ind = x.value; render(); return; }
  if (x.id === "fromSel") { state.from = Number(x.value); render(); return; }
  if (x.id === "simMode") { state.sim.mode = x.value; state.sim.rateN = null; state.sim.rateD = null; state.sim.rateA = null; state.sim.rateB = null; state.sim.targetShare = null; state.sim.targetYear = null; render(); return; }
  if (x.id === "simNum") { state.sim.num = x.value; state.sim.rateN = null; state.sim.targetShare = null; render(); return; }
  if (x.id === "simDen") { state.sim.den = x.value; state.sim.rateD = null; state.sim.targetShare = null; render(); return; }
  if (x.id === "simRateN") { state.sim.rateN = Number(x.value) / 100; render(); return; }
  if (x.id === "simRateD") { state.sim.rateD = Number(x.value) / 100; render(); return; }
  if (x.id === "simIndA") { state.sim.indA = x.value; state.sim.rateA = null; state.sim.targetYear = null; render(); return; }
  if (x.id === "simIndB") { state.sim.indB = x.value; state.sim.rateB = null; state.sim.targetYear = null; render(); return; }
  if (x.id === "simRateA") { state.sim.rateA = Number(x.value) / 100; render(); return; }
  if (x.id === "simRateB") { state.sim.rateB = Number(x.value) / 100; render(); return; }
  if (x.id === "simTargetShare") { state.sim.targetShare = Number(x.value); render(); return; }
  if (x.id === "simTargetYear") { state.sim.targetYear = Number(x.value); render(); return; }
  if (x.id === "simInd") { state.sim.ind = x.value; state.sim.rate = null; state.sim.target = null; render(); return; }
  if (x.id === "simCty") { state.sim.cty = x.value; state.sim.rate = null; state.sim.target = null; render(); return; }
  if (x.id === "simHz") { state.sim.horizon = Number(x.value); state.sim.target = null; render(); return; }
  if (x.id === "simRate") { state.sim.rate = Number(x.value) / 100; render(); return; }
  if (x.id === "simTarget") { state.sim.target = Number(x.value); render(); return; }
  if (x.hasAttribute("data-deflang")) { setDefLang(x.value); return; }
});
document.addEventListener("input", function (ev) {
  var x = ev.target;
  if (x.id === "simRate" || x.id === "simTarget" || x.id === "simRateN" || x.id === "simRateD" ||
      x.id === "simRateA" || x.id === "simRateB" || x.id === "simTargetShare") return; /* handled on change to avoid re-render on each keystroke */
});
window.addEventListener("hashchange", function () { readHash(); render(); });

/* ---------------- boot ---------------- */
function boot() {
  var m = /[?&]lang=(ar|en)/.exec(location.search);
  if (m) { LANG = m[1]; lsSet("eia.lang", LANG); }
  var dl = document.querySelector("[data-deflang]");
  if (dl) dl.value = DEFLANG;
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });
  if (dl) dl.addEventListener("change", function () { setDefLang(dl.value); });
  readHash();
  render();
  if (/[?&]selftest=1/.test(location.search)) selfTest();
}
function stIds() {
  var out = [];
  el("view").querySelectorAll("select,input").forEach(function (x) { if (x.id && out.indexOf(x.id) < 0) out.push(x.id); });
  return out;
}
/* set every control on the current screen to every value it offers, re-querying
   the element after each change because a change re-renders the screen */
function stWalk(rep) {
  for (var pass = 0; pass < 4; pass++) {
    var ids = stIds(), did = 0;
    ids.forEach(function (id) {
      var x = el(id); if (!x) return;
      if (x.tagName === "SELECT") {
        var n = x.options.length;
        for (var i = 0; i < n; i++) {
          var y = el(id); if (!y || y.options.length <= i) break;
          y.value = y.options[i].value;
          y.dispatchEvent(new Event("change", { bubbles: true }));
          rep.steps++; did++;
        }
      } else if (x.type === "number") {
        ["0", "2.5", "12", "1500"].forEach(function (v) {
          var w = el(id); if (!w) return;
          w.value = v; w.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; did++;
        });
      } else {
        ["", "1", "غاز", "gas"].forEach(function (v) {
          var w = el(id); if (!w) return;
          w.value = v; w.dispatchEvent(new Event("input", { bubbles: true })); rep.steps++; did++;
        });
      }
    });
    if (!did) break;
  }
}
/* click every button on the current screen (country chips, copy link, csv, history) */
function stButtons(rep) {
  var list = [];
  el("view").querySelectorAll("button").forEach(function (b) { list.push(b); });
  list.forEach(function (b) {
    try { b.click(); rep.steps++; rep.buttons++; } catch (e) { ERRORS.push("button: " + e.message); }
  });
}
function selfTest() {
  var rep = { errors: [], steps: 0, langs: {}, checks: {} };
  var tabIds = TABS.map(function (x) { return x.id; });
  ["ar", "en"].forEach(function (lg) {
    LANG = lg; render();
    var r = { screens: {}, analyses: 0, details: 0, charts: 0, tables: 0, controls: 0, buttons: 0, figs: 0, noData: 0, formulas: 0, concls: 0 };
    tabIds.forEach(function (id) {
      state.screen = id; render();
      var v = el("view");
      var txt = v.textContent || "";
      r.screens[id] = { chars: txt.length, charts: v.querySelectorAll("svg.chart").length, tables: v.querySelectorAll("table").length, expl: v.querySelectorAll("details.explain").length };
      r.charts += v.querySelectorAll("svg.chart").length;
      r.tables += v.querySelectorAll("table").length;
      var before = rep.steps;
      stWalk(rep);
      r.controls += rep.steps - before;
      var bb = rep.steps;
      stButtons(rep);
      r.buttons += rep.steps - bb;
    });
    /* every analysis, in this language: rendered, has figures, opens its explanation, copies its link */
    state.screen = "analyses"; state.anaQ = ""; render();
    ANA.forEach(function (a) {
      var card = el("a" + a.n);
      if (card && (card.textContent || "").length > 120) r.analyses++;
      if (!card) { ERRORS.push("analysis " + a.n + " missing"); return; }
      r.figs += card.querySelectorAll(".fig").length;
      if (card.querySelector(".formula")) r.formulas++;
      if (card.querySelector(".concl")) r.concls++;
      if ((card.textContent || "").indexOf(t("لا توجد بيانات", "No data")) >= 0 ||
          (card.textContent || "").indexOf(t("لا توجد بيانات كافية", "Not enough data")) >= 0) r.noData++;
      var det = card.querySelectorAll("details.explain");
      r.details += det.length;
      det.forEach(function (d) { d.open = true; rep.steps++; });
      var btn = card.querySelector("[data-copy]");
      if (btn) { try { btn.click(); rep.steps++; } catch (e) { ERRORS.push("copy " + a.n + ": " + e.message); } }
    });
    /* the analyses filter, in both languages */
    var q = el("anaQ");
    if (q) {
      [lg === "ar" ? "غاز" : "gas", "12", "", "zzz"].forEach(function (term) {
        var box = el("anaQ"); if (!box) return;
        box.value = term; box.dispatchEvent(new Event("input", { bubbles: true })); rep.steps++;
      });
      state.anaQ = ""; render();
    }
    rep.langs[lg] = r;
  });
  rep.errors = ERRORS.slice();
  rep.counts = { analyses: ANA.length, sections: SECS.length, indicators: CODES.length, countries: CTC.length };
  rep.checks = {
    analysesPerLang: ANA.length,
    minAnalyses: ANA.length >= 100,
    noErrors: ERRORS.length === 0,
    everyAnalysisHasFigs: rep.langs.ar.figs > 0 && rep.langs.en.figs > 0,
    everyAnalysisHasFormula: rep.langs.ar.formulas === ANA.length && rep.langs.en.formulas === ANA.length,
    everyAnalysisHasConclusion: rep.langs.ar.concls === ANA.length && rep.langs.en.concls === ANA.length
  };
  var pre = document.createElement("pre");
  pre.id = "selftest";
  pre.textContent = "SELFTEST " + JSON.stringify(rep);
  document.body.appendChild(pre);
  window.__SELFTEST__ = rep;
}

boot();
})();
