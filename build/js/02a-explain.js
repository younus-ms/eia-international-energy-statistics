/* ============================================================================
   Part 2: plain explanations for every screen, chart, table and control
   ========================================================================== */
var EX = {
 "screen:overview": {
  what: ["الصفحة دي بتعرض آخر رقم نشرته إدارة معلومات الطاقة الأمريكية لكل مؤشر رئيسي، لمصر، في كروت واضحة، وتحتها جدول يقول كل مؤشر من أي سنة لأي سنة وكام سنة ناقصة.",
         "This screen shows the latest number the U.S. Energy Information Administration published for each main indicator for Egypt, in clear cards, followed by a table that says which years each indicator covers and how many years are missing."],
  ana: ["زي لوحة عدادات عربية: عداد للبنزين وعداد للزيت وعداد للحرارة، كل واحد بوحدته، وجنب كل عداد ورقة مكتوب فيها مين قرأه وامتى. مش رقم واحد مبهم في نص الصفحة.",
        "Like a car's dashboard: a fuel gauge, an oil gauge, a temperature gauge, each in its own unit, with a label next to each saying who read it and when. Not one mysterious number in the middle of the page."],
  where: ["كل الأرقام من ملف التحميل المجمّع الرسمي لإحصاءات الطاقة الدولية عند EIA، ومكتوب تحت كل كارت كود السلسلة والسنة والناشر. تاريخ سحب البيانات مكتوب في صفحة المصادر والمنهج.",
          "Every number comes from EIA's official bulk download of International Energy Statistics, and each card names the series code, the year and the publisher. The download date is on the sources-and-method screen."],
  why: ["عشان تاخد صورة سريعة عن الطاقة في مصر في نص دقيقة، وفي نفس الوقت تقدر تتأكد من أي رقم بنفسك من الملف الأصلي.",
        "So you get a quick picture of Egypt's energy in half a minute, while still being able to check any number yourself against the original file."]
 },
 "screen:series": {
  what: ["الصفحة دي بتعرض المؤشر اللي تختاره سنة بسنة، لأي مجموعة من الدول الاثنتي عشرة تحددها. الرسم بيوضح الشكل، والجدول بيعرض كل سنة برقمها.",
         "This screen shows the indicator you pick year by year, for any set of the twelve countries you choose. The chart shows the shape; the table shows every year with its number."],
  ana: ["زي كشف حساب: الرسم بيوريك الاتجاه، والجدول بيوريك كل حركة بتاريخها. الاتنين من نفس البيانات.",
        "Like a bank statement: the chart shows the trend, the table shows every entry with its date. Both come from the same data."],
  where: ["من ملف EIA مباشرة بلا أي تعديل. لو الوكالة مش ناشرة رقم لسنة معينة، الخلية تبقى «—» والخط يقف عند السنة دي ويكمل بعدها.",
          "Straight from the EIA file with no adjustment. If EIA published no number for a year, the cell shows a dash and the line stops there and resumes after the gap."],
  why: ["الاتجاه أهم من رقم سنة واحدة. الرسم بيوريك هل الإنتاج أو الاستهلاك بيتحرك بسرعة ولا واقف، والجدول بيديك الرقم اللي تنقله أو تحسب بيه.",
        "The trend matters more than a single year. The chart shows whether production or consumption is moving quickly or standing still, and the table gives you the number to quote or compute with."]
 },
 "screen:compare": {
  what: ["نفس المؤشر في الدول الاثنتي عشرة جانب بعض، بآخر سنة متاحة لكل دولة. الرسم أفقي عشان الأسماء تتقرأ، والجدول تحته فيه الرقم وسنته وعدد السنوات المتاحة.",
         "The same indicator for all twelve countries side by side, using each country's latest available year. The chart is horizontal so the names are readable; the table below gives the value, its year, and how many years are available."],
  ana: ["زي ما تحط اثنتي عشرة عربية على ميزان واحد، كل واحدة بآخر قراءة عندها، وتكتب جنب كل قراءة تاريخ القياس.",
        "Like putting twelve cars on one scale, each with its most recent reading, and writing the date of each reading next to it."],
  where: ["ملف EIA، مؤشر واحد لكل الدول. سنة كل دولة مكتوبة جنب رقمها لأن السنوات مش واحدة دايماً.",
          "The EIA file, one indicator for all countries. Each country's year is written next to its value because the years are not always the same."],
  why: ["عشان تعرف موقع مصر الحقيقي بالنسبة لدول شبهها، بدل ما تشوف رقمها لوحده من غير مرجع.",
        "So you can see where Egypt really stands next to comparable countries, instead of reading its number with no reference point."]
 },
 "screen:simulate": {
  what: ["القسم ده بياخد آخر رقم مقاس ويطبّق عليه معدل تغيير تختاره أنت، لسنين جاية. مش بيانات: ده حساب ظاهر بالمعادلة، ومكتوب عليه «إسقاط» في كل مكان.",
         "This section takes the latest measured value and applies a rate of change you choose, forward in time. It is not data: it is arithmetic with the formula shown, and it is labelled a projection everywhere."],
  ana: ["زي ما تحسب ميعاد وصولك لو مشيت بنفس السرعة الحالية: الرقم مفيد للتخطيط، لكنه مش وعد — لو السرعة اتغيرت، الوصول يتغير.",
        "Like working out your arrival time if you keep your current speed: useful for planning, but not a promise. If the speed changes, the arrival time changes."],
  where: ["نقطة البداية رقم حقيقي من EIA (مؤشر وسنة مكتوبين). باقي الأرقام حساب البرنامج من المعدل اللي اخترته، ومفيش أي رقم منها منشور من الوكالة.",
          "The starting point is a real EIA number (indicator and year named). Every later number is this app's arithmetic from the rate you chose; none of them is published by EIA."],
  why: ["عشان تشوف أثر معدل معين: لو الاستهلاك كمل بنفس سرعة آخر عشر سنين، فين نوصل بعد خمسة عشر سنة؟ ولو ابطأ، إيه الفرق؟",
        "So you can see what a given rate does: if consumption keeps the pace of the last ten years, where do we land in fifteen years, and what changes if it slows?"]
 },
 "screen:analyses": {
  what: ["الصفحة دي فيها التحليلات المرقّمة: كل واحد بيحسب أرقامه من البيانات المخزّنة، ويكتب المعادلة والافتراض والخلاصة بالكلام العادي.",
         "This screen holds the numbered analyses: each one computes its figures from the stored data and writes the formula, the assumption and a plain-language conclusion."],
  ana: ["زي تقرير مهندس: قياس، ثم شرح إزاي اتقاس، ثم جملة واحدة معناها إيه. مش جدول أرقام من غير تفسير.",
        "Like an engineer's note: a measurement, then how it was measured, then one sentence on what it means. Not a table of numbers with no reading."],
  where: ["من نفس اللقطة المخزّنة من ملف EIA. كل تحليل بيسمّي المؤشر والسنة جوه أرقامه.",
          "From the same stored EIA snapshot. Every analysis names the indicator and the year inside its own figures."],
  why: ["عشان تعرف مش بس الرقم، لكن إيه اللي بيقوله وإيه اللي مايقولهوش. التحليل بيقف عند الوصف، ومابيدّعيش سبب.",
        "So you get not just the number but what it does and does not say. The analyses stop at description and do not claim causes."]
 },
 "screen:sources": {
  what: ["الصفحة دي بتقول المصدر بالظبط: مين نشر البيانات، بأي ترخيص، إزاي البرنامج سحبها، وإيه حدودها.",
         "This screen states the source exactly: who published the data, under which licence, how the app downloaded it, and what its limits are."],
  ana: ["زي الملصق على علبة دواء: المادة، الجرعة، والتحذيرات. لو مش عارف المصدر، مش تقدر تعتمد على الرقم.",
        "Like the label on a medicine box: the ingredient, the dose, and the warnings. Without the source, you cannot rely on the number."],
  where: ["فيها كود كل سلسلة كما هو في EIA، والرابط اللي اتسحبت منه البيانات، وتاريخ السحب، ورقم إصدار الملف.",
          "It lists each series code as EIA writes it, the link the data were downloaded from, the download date, and the file version."],
  why: ["عشان أي حد يقدر يعيد نفس الأرقام بنفسه، ويعرف إيه اللي البرنامج ماعندهوش إجابة عليه.",
        "So anyone can reproduce the same numbers, and know what this app does not answer."]
 },
 "chart:overview": {
  what: ["خطّين لمصر: إنتاج النفط والسوائل الأخرى، واستهلاكها، من 1980 لآخر سنة منشورة، بوحدة ألف برميل يومياً.",
         "Two lines for Egypt: petroleum and other liquids production and consumption, 1980 to the latest published year, in thousand barrels per day."],
  ana: ["زي ما ترسم دخلك ومصروفك على نفس الورقة: لما المصروف يقرب من الدخل، الفرق اللي كان بيتبقى بيختفي.",
        "Like plotting your income and your spending on the same sheet: when spending closes in on income, the margin that used to be left disappears."],
  where: ["سلسلتان من EIA: <code>53-1</code> للإنتاج و<code>5-2</code> للاستهلاك، سنة بسنة، بلا أي ملء للفراغات.",
          "Two EIA series: <code>53-1</code> for production and <code>5-2</code> for consumption, year by year, with no gap filling."],
  why: ["الفرق بين الخطين هو هامش التصدير أو حجم الاستيراد. لما الخطين يتقاطعوا، البلد اتحول من مُصدِّر صافي لمستورد صافي.",
        "The gap between the two lines is the export margin or the import need. When the lines cross, the country has turned from a net exporter into a net importer."]
 },
 "chart:series": {
  what: ["خط لكل دولة اخترتها، بنفس المؤشر ونفس الوحدة، على محور سنوات واحد.",
         "One line per selected country, same indicator and same unit, on one year axis."],
  ana: ["زي ما تحط مساطر جانب بعض: كل مسطرة لنفس المؤشر، فتقدر تشوف مين أطول من غير ما تحسب في دماغك.",
        "Like laying rulers side by side: each measures the same thing, so you can see which is longer without doing the arithmetic in your head."],
  where: ["من اللقطة المخزّنة، مؤشر واحد لكل الدول المختارة. سنة الأساس مختلفة بين الدول لو المؤشر بدأ متأخر عند بعضها.",
          "From the stored snapshot, one indicator for the chosen countries. Start years differ where the indicator begins later for some countries."],
  why: ["عشان تشوف الفروق في السرعة مش في الحجم بس: دولتين بنفس الرقم النهارده ممكن يكونوا ماشيين في اتجاهين مختلفين.",
        "So you see differences in speed, not only in size: two countries with the same number today can be moving in opposite directions."]
 },
 "chart:compare": {
  what: ["أعمدة أفقية: كل عمود دولة، بطول يمثل آخر رقم عندها في المؤشر المختار، وسنته مكتوبة جنبه.",
         "Horizontal bars: one bar per country, its length showing that country's latest value for the chosen indicator, with the year written beside it."],
  ana: ["زي ما تصفّ عربيات على خط واحد: الطول بيوريك الفرق في لمحة، والأرقام جنب كل عمود بتديك الدقة.",
        "Like parking cars along one line: the length shows the difference at a glance, and the numbers beside each bar give the precision."],
  where: ["ملف EIA، آخر سنة متاحة لكل دولة على حدة. المحور بيبدأ من صفر عشان الفروق متتضخمش.",
          "The EIA file, each country's own latest available year. The axis starts at zero so differences are not exaggerated."],
  why: ["عشان تشوف الترتيب والحجم مع بعض: مين الأكبر، وبكام، ومن غير ما تنسى إن كل عمود من سنة مختلفة.",
        "So you see rank and size together: who is larger, by how much, without forgetting that each bar comes from a different year."]
 },
 "chart:sim": {
  what: ["خط متصل للبيانات المقاسة، وخط متقطع للإسقاط المحسوب من المعدل اللي في الخانة.",
         "A solid line for measured data and a dashed line for the projection computed from the rate in the box."],
  ana: ["زي ما تمد خط الرسم بقلم مختلف بعد آخر نقطة حقيقية: عارف إنه امتداد، ومش جزء من القياس.",
        "Like extending a drawing with a different pen after the last real point: you know it is an extension, not part of the measurement."],
  where: ["الجزء المتصل من EIA. الجزء المتقطع حساب البرنامج، وسنة الأساس هي آخر رقم مقاس.",
          "The solid part is from EIA. The dashed part is the app's arithmetic, and the base year is the last measured value."],
  why: ["عشان تفرّق بالعين بين اللي اتقاس واللي اتحسب، وماتنساش إن الإسقاط افتراض مش خبر.",
        "So your eye separates what was measured from what was calculated, and you do not mistake a projection for news."]
 },
 "table:coverage": {
  what: ["لكل مؤشر: أول سنة فيها رقم، آخر سنة، عدد السنوات اللي فيها رقم، والسنوات الناقصة بالاسم.",
         "For each indicator: first year with a number, last year, how many years carry a number, and the missing years by name."],
  ana: ["زي جدول حضور: بيقول مين حاضر في أي حصة، ومين غاب، من غير ما يخمّن الغايب كان فين.",
        "Like an attendance sheet: it says who was present in which session and who was absent, without guessing where the absent one was."],
  where: ["محسوب من اللقطة المخزّنة نفسها، مش من وصف خارجي.",
          "Computed from the stored snapshot itself, not from an outside description."],
  why: ["عشان تعرف قبل ما تقارن: هل الرقم اللي بتقارن بيه موجود في نفس السنة عند الطرف التاني؟",
        "So you know before comparing: does the other side even have a number for the same year?"]
 },
 "table:series": {
  what: ["كل سنة في صف، وكل دولة اخترتها في عمود، والخلية فيها الرقم المنشور أو شرطة لو مفيش رقم.",
         "One row per year, one column per selected country, each cell holding the published number or a dash where there is none."],
  ana: ["زي دفتر درجات: الصفوف سنوات والأعمدة مواد، والفراغ معناه إن الطالب ماكانش مسجل، مش إنه خد صفر.",
        "Like a grade book: rows are years and columns are subjects, and a blank means the student was not enrolled, not that they scored zero."],
  where: ["اللقطة المخزّنة من EIA، بلا أي تعديل. الشرطة معناها «مفيش رقم منشور»، مش صفر.",
          "The stored EIA snapshot, unadjusted. A dash means “no published number”, not zero."],
  why: ["عشان تنقل رقم لواحد بعينه أو تحسب بيه، وفي نفس الوقت تشوف الفراغات اللي في السلسلة.",
        "So you can quote or compute with one specific number while seeing the gaps in the series."]
 },
 "table:compare": {
  what: ["لكل دولة: الرقم وسنته وعدد السنوات المتاحة والفرق عن الأعلى وعن الأقل.",
         "For each country: the value, its year, the number of years available, and the gap to the highest and the lowest."],
  ana: ["زي ترتيب في مسابقة: الترتيب لوحده مايقولش الفرق، والفرق لوحده مايقولش الترتيب. الجدول بيديك الاتنين.",
        "Like a race result: the rank alone does not give the margin, and the margin alone does not give the rank. The table gives both."],
  where: ["محسوب من القيم المعروضة في نفس الجدول، وكل قيمة من سنتها هي.",
          "Computed from the values shown in the same table, each from its own year."],
  why: ["عشان تعرف حجم الفجوة مش بس وجودها: هل الفرق صغير ولا كبير؟",
        "So you know the size of the gap, not just that it exists: is the difference small or large?"]
 },
 "ctl:indicator": {
  what: ["قائمة المؤشرات المتاحة في اللقطة، كل واحد بوحدته. اختيار مؤشر بيغيّر الرسم والجدول مع بعض.",
         "The list of indicators in the snapshot, each with its unit. Choosing one changes the chart and the table together."],
  ana: ["زي ما تختار مادة في الآلة الحاسبة: كل مادة ليها وحدة، ومينفعش تجمع متر مع كيلو.",
        "Like choosing a quantity in a calculator: each has its own unit, and you cannot add metres to kilograms."],
  where: ["أسماء المؤشرات ترجمة هذا البرنامج؛ الاسم الرسمي وكود السلسلة في صفحة المصادر.",
          "The indicator names are this app's translation; the official name and series code are on the sources screen."],
  why: ["عشان تشوف نفس الدولة من زاوية تانية: نفط، غاز، كهرباء، فحم، انبعاثات.",
        "So you can look at the same country from another angle: oil, gas, electricity, coal, emissions."]
 },
 "ctl:countries": {
  what: ["أزرار الدول: كل زر بيضيف أو يشيل دولة من الرسم والجدول. مصر ثابتة في كل الحالات.",
         "Country buttons: each adds or removes a country from the chart and table. Egypt always stays."],
  ana: ["زي ما تختار مين يقعد على الطربيزة: العدد اللي تختاره هو اللي هتشوفه، والباقي مش غايب، هو بس مش معروض.",
        "Like choosing who sits at the table: you see the ones you picked; the rest are not absent, just not shown."],
  where: ["الدول الاثنتا عشرة موجودة كلها في اللقطة، والاختيار بيأثر في العرض فقط.",
          "All twelve countries are in the snapshot; the choice affects the display only."],
  why: ["عشان تقلل الزحمة: خطين أو تلاتة بيتقرأوا أسهل من اثنتي عشرة خط فوق بعض.",
        "So you can cut the clutter: two or three lines read more easily than twelve lines on top of each other."]
 },
 "ctl:export": {
  what: ["زر تنزيل CSV بينزّل نفس الأرقام اللي على الشاشة، بترميز UTF-8، يفتح في Excel بعربي سليم.",
         "The CSV button downloads the same numbers shown on the screen, in UTF-8, which opens in Excel with Arabic intact."],
  ana: ["زي ما تاخد صورة من الشاشة، لكن بدل الصورة تحصل على جدول تقدر تحسب فيه.",
        "Like taking a screenshot, except you get a table you can compute with instead of a picture."],
  where: ["نفس اللقطة المخزّنة، بدون أي إضافة أو تقدير.",
          "The same stored snapshot, with nothing added or estimated."],
  why: ["عشان تكمل شغلك في Excel أو تحفظ نسخة تشوفها بعدين من غير ما تفتح البرنامج.",
        "So you can continue in Excel or keep a copy to look at later without opening the app."]
 },
 "method:source": {
  what: ["بيان المصدر: الجهة الناشرة، اسم مجموعة البيانات، ملف التحميل المستخدم، إصدار الملف، والترخيص.",
         "The source statement: publisher, dataset name, the download file used, the file version, and the licence."],
  ana: ["زي سند الملكية: بيقول البيانات جاية منين، وبأي حق تستخدمها.",
        "Like a title deed: it says where the data came from and under what right you may use them."],
  where: ["من ملف EIA نفسه: حقل <code>last_updated</code> في كل سلسلة، وتاريخ الملف المضغوط، وصفحة حقوق النشر عند الوكالة.",
          "From the EIA file itself: the <code>last_updated</code> field on every series, the zip file date, and the agency's copyright page."],
  why: ["عشان تعرف إذا كانت النسخة اللي في إيدك قديمة، وتقدر تنسب البيانات صح.",
        "So you know whether your copy is stale, and can attribute the data correctly."]
 },
 "method:formula": {
  what: ["معادلة الإسقاط المستخدمة، مكتوبة كما يحسبها البرنامج، بالسنوات والأرقام الفعلية.",
         "The projection formula, written exactly as the app computes it, with the actual years and numbers."],
  ana: ["زي وصفة: المكوّنات والخطوات مكتوبة، فتقدر تعيد نفس النتيجة في أي آلة حاسبة.",
        "Like a recipe: ingredients and steps written down, so you can reproduce the same result in any calculator."],
  where: ["المعادلة من هذا البرنامج، ومش من EIA. الوكالة تنشر الماضي، مش هذا الإسقاط.",
          "The formula is this app's, not EIA's. The agency publishes the past, not this projection."],
  why: ["عشان مايبقاش فيه صندوق أسود: أي رقم إسقاط تقدر تشوفه وتعيد حسابه.",
        "So there is no black box: every projected number can be seen and recomputed."]
 },
 "method:limits": {
  what: ["قائمة الحدود: اللي البيانات دي ماتقولهوش، واللي لازم تعرفه قبل ما تستخدمها في قرار.",
         "The list of limits: what this data does not say, and what you must know before using it in a decision."],
  ana: ["زي تحذيرات على جهاز: الحرارة القصوى والجهد المسموح. لو تجاهلتها، الجهاز بيشتغل، بس مش مضمون.",
        "Like the warnings on an appliance: maximum temperature and allowed voltage. Ignore them and it still runs, just not reliably."],
  where: ["من توثيق EIA نفسه ومن فحص البرنامج للسلاسل: التغطية، السنوات، وتعاريف المؤشرات.",
          "From EIA's own documentation and from the app's inspection of the series: coverage, years, and indicator definitions."],
  why: ["عشان ماتبنيش قرار على رقم معناه غير اللي انت فاكره. معظم الأخطاء بتيجي من الاستخدام مش من الرقم.",
        "So you do not build a decision on a number that means something other than you think. Most errors come from the use, not the number."]
 },
 "ctl:simtype": {
  what: ["اختيار نوع الحساب: مؤشر واحد بمعدل، أو حصة مؤشر من مؤشر آخر، أو تقاطع مؤشرين.",
         "The choice of calculation: one indicator at a rate, a share of one indicator in another, or two indicators crossing."],
  ana: ["زي اختيار أداة قياس: مسطرة لطول، ميزان لوزن، وساعة لوقت. نفس الفكرة، أداة مختلفة لكل سؤال.",
        "Like choosing a measuring tool: a ruler for length, a scale for weight, a clock for time. Same idea, a different tool per question."],
  where: ["الأنواع الثلاثة كلها حساب على اللقطة المخزّنة، وكل واحد بيعرض معادلته بنفس الأرقام اللي استخدمها.",
          "All three are arithmetic on the stored snapshot, and each prints its formula with the numbers it used."],
  why: ["عشان تختار السؤال الصح: «هيوصل لكام» سؤال مختلف عن «حصته هتبقى كام» و«إمتى هيتقاطع مع التاني».",
        "So you pick the right question: “how much will it reach” differs from “what share will it hold” and “when does it cross the other one”."]
 },
 "ctl:simshare": {
  what: ["خانات الحصة: البسط والمقام والدولة ومعدل نمو كل واحد والأفق. البسط بيتقسم على المقام في كل سنة.",
         "The share controls: numerator, denominator, country, each one's growth rate, and the horizon. The numerator is divided by the denominator every year."],
  ana: ["زي حصة بند من مصروف البيت: المصروف بيكبر والدخل بيكبر، والحصة بتتحدد بالاتنين مش بواحد.",
        "Like a budget line's share of household spending: the line grows and income grows, and the share is set by both, not one."],
  where: ["المؤشران من ملف EIA، والمعدلان من آخر عشر سنين افتراضاً وقابلان للتغيير، والأفق اختيارك.",
          "Both indicators come from the EIA file, the rates default to the last ten years and can be changed, and the horizon is your choice."],
  why: ["عشان تشوف حصة بتتحسن أو بتسوء من غير ما تحتاج تعرف الأرقام المطلقة، وده أنضف للمقارنة بين بلاد بأحجام مختلفة.",
        "So you see a share improving or worsening without needing the absolute numbers, which compares cleanly across countries of different sizes."]
 },
 "ctl:simcross": {
  what: ["خانات التقاطع: مؤشران، دولة، معدل نمو كل واحد، والأفق. البرنامج بيدور على أول سنة يقلب فيها الفرق بينهم إشارته.",
         "The crossing controls: two indicators, a country, each one's growth rate, and the horizon. The app looks for the first year the difference between them changes sign."],
  ana: ["زي ما تسأل إمتى مصروفك هيعدّي دخلك: السؤال مش عن رقم، عن لحظة.",
        "Like asking when your spending will pass your income: the question is not a number, it is a moment."],
  where: ["المؤشران من ملف EIA، والاتنين لازم يكونوا بنفس الوحدة. لو الوحدتين مختلفتين، البرنامج بيحذّر إن المقارنة مش صالحة.",
          "Both indicators come from the EIA file and must share a unit. When the units differ the app warns that the comparison is not valid."],
  why: ["لأن أهم سؤال في الطاقة غالباً «إمتى»: إمتى الاستهلاك يعدّي الإنتاج، وإمتى المتجددة تعدّي الفحم.",
        "Because the most useful energy question is often “when”: when consumption passes production, when renewables pass coal."]
 },
 "chart:simshare": {
  what: ["رسم الحصة: الخط المتصل حصة محسوبة من أرقام منشورة، والمتقطع حساب من المعدلين لحد الأفق.",
         "The share chart: the solid line is a share computed from published figures, the dashed line is arithmetic from the two rates to the horizon."],
  ana: ["زي ما تمد خط على ورق رسم بياني بنفس الميل: الامتداد مش بيانات، هو استمرار للاتجاه.",
        "Like extending a line on graph paper at the same slope: the extension is not data, it is the trend continued."],
  where: ["الجزء المتصل من اللقطة المخزّنة، والجزء المتقطع من معادلة الحصة المكتوبة تحت الرسم.",
          "The solid part comes from the stored snapshot; the dashed part comes from the share formula printed under the chart."],
  why: ["عشان تفرّق بعينك بين اللي اتقاس واللي اتحسب قبل ما تقرأ أي رقم في الجدول.",
        "So you can see the measured against the computed before reading any number in the table."]
 },
 "chart:simcross": {
  what: ["رسم التقاطع: خطان متصلان للبيانات المنشورة وخطان متقطعان للحساب، ونقطة التقاطع هي أول سنة يقلب فيها الفرق إشارته.",
         "The crossing chart: two solid lines for published data and two dashed lines for the arithmetic, with the crossing at the first year the difference changes sign."],
  ana: ["زي نقطة تقاطع طريقين على خريطة: اللحظة اللي فيها الاتنين في نفس المكان.",
        "Like where two roads cross on a map: the moment both are at the same place."],
  where: ["المقاس من اللقطة، والحساب من المعدلين المكتوبين، والتقاطع محسوب من الفرق بين الخطين.",
          "Measured values from the snapshot, the arithmetic from the two stated rates, and the crossing computed from the difference between the lines."],
  why: ["عشان تشوف هل التقاطع قريب ولا بعيد، وكم الفرق عند الأفق — وده اللي بيحدد إذا كان القرار مستعجل.",
        "So you see whether the crossing is near or far and how wide the gap is at the horizon, which decides whether the decision is urgent."]
 }
};
