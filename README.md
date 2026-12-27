# الطاقة في مصر والعالم — Egypt and the world: energy

![لقطة من البرنامج / Screenshot](shots/overview-ar.png)

**أسئلة يجيبها:** كيف تغيّر مزيج مصر؟ وأي الوقود نما أسرع من الطلب؟
**Questions it answers:** How did Egypt's energy mix shift, and which fuel grew faster than demand?

### تطبيق تحليل ومحاكاة من إحصاءات الطاقة الدولية عند وكالة الطاقة الأمريكية (EIA) — ملف HTML واحد يعمل بدون إنترنت

---

## بالعربي

### إيه ده؟
تطبيق واحد، ملف HTML واحد، بيفتح بالدبل كليك من غير إنترنت ومن غير تثبيت. جواه لقطة من **إحصاءات الطاقة الدولية (International Energy Statistics)** عند إدارة معلومات الطاقة الأمريكية: **28 مؤشراً** للطاقة (إنتاج واستهلاك وتجارة النفط والغاز والفحم، الكهرباء حسب الوقود، إجمالي الطاقة، الانبعاثات) لمصر و**11 دولة مقارنة**، من 1973 (حيث تنشر الوكالة) لآخر سنة منشورة (2025 لمعظم السلاسل، 2024 لإجمالي الطاقة).

**الملف:** `EIA-Energy.html` (حوالي 952 كيلوبايت، البيانات مخزّنة جواه).

### الشاشات
| الشاشة | فيها إيه |
|---|---|
| نظرة عامة | آخر رقم لمصر في 8 مؤشرات، جمل محسوبة من الأرقام، رسم الإنتاج مقابل الاستهلاك 1980–2025، وجدول تغطية البيانات (أول سنة، آخر سنة، السنوات الناقصة) |
| السلاسل الزمنية | مؤشر تختاره و12 دولة تختارها، سنة بسنة، رسم + جدول + قائمة السنوات الناقصة |
| مقارنة الدول | نفس المؤشر في 12 دولة بآخر سنة لكل دولة، أعمدة أفقية + جدول بالفرق عن الأعلى والأقل |
| محاكاة | **تلات أنواع حساب**: مؤشر واحد بمعدل، حصة مؤشر من مؤشر آخر، وتقاطع مؤشرين. كل نوع بيعرض معادلته بأرقامه، ويفصل المقاس عن الإسقاط، وبيعمل الحساب بالعكس لهدف |
| التحليلات | **104 تحليلات مرقّمة** في 12 قسماً، كل واحد بأرقامه المحسوبة ومعادلته بأرقام حقيقية وافتراضه وخلاصة مستخرجة من البيانات |
| المصادر والمنهج | المصدر، الترخيص، إصدار الملف، طريقة السحب، حدود البيانات، وتنزيل كل البيانات CSV |

### اللي مطلوب وموجود
- **ملف واحد يفتح بالدبل كليك ويعمل أوفلاين** — البيانات كلها مخزّنة جوه الملف، مفيش أي طلب شبكة وقت التشغيل.
- **عربي وإنجليزي** بزر تبديل، **مع لغة افتراضية قابلة للتحديد** بتتحفظ في المتصفح، واتجاه RTL كامل.
- **شرح مبسط** (مطوي، يفتح بكليك) على **كل شاشة وكل رسم وكل جدول وكل مؤشر وكل تحليل وكل تحكم**: بيقيس إيه، مثال من الحياة، من أين تأتي الأرقام، وليه يهم.
- **كل رقم بيسمّي مؤشره وسنته**، ومكتوب تحته كود السلسلة عند الوكالة.
- **السنوات الناقصة فراغ مش صفر**: الخط بيقف عند السنة الناقصة ويكمل بعدها، والجدول بيقول أي سنين ناقصة بالاسم.
- **الإسقاطات مكتوب عليها «إسقاط»** والمعادلة ظاهرة، والمقاس مفصول عن المحسوب في كل جدول وفي كل رسم (خط متصل مقابل متقطع)، ومفيش أي رقم إسقاط منسوب للوكالة.
- **حساب عكسي** في المحاكاة وفي تحليلات السيناريو: إيه المعدل المطلوب للوصول لهدف، وإمتى بيتقاطع مؤشرين.
- **تصدير CSV** من كل شاشة، ومن كل نوع محاكاة، وكل البيانات من صفحة المصادر.
- **مفيش ادعاء سببي** من تحرك رقمين مع بعض: التحليلات بتوصف وبتفرّق صريح بين الارتباط والسبب.

### التحليلات (104 في 12 قسماً)
1. **النفط والسوائل (1–12):** إنتاج مصر من كام لكام، الاستهلاك (عشر سنين مقابل عشرين)، نسبة الاكتفاء الذاتي وسنة التقاطع، القمة والهبوط، تفكيك الخام مقابل سوائل الغاز، تركيبة الاستهلاك، أسرع منتج نمواً، ترتيب مصر، السعودية مقابل مصر، حصة النفط من الطاقة، أكبر تغير سنوي، **وفحص بيانات كشف سلسلتين بنفس الأرقام**.
2. **الغاز الطبيعي (13–23):** الإنتاج من كام لكام، سنة تقاطع الإنتاج مع الاستهلاك، ميزان الغاز، الواردات والصادرات، حصة الغاز من الطاقة، ترتيب مصر، الاعتماد على الواردات، **فحص اتساق الميزان**، وأكبر تغير سنوي.
3. **الكهرباء والمتجددة (24–34):** نمو التوليد، معامل الحمل، حصة المتجددة، الشمس من صفر، الرياح مقابل الشمس، المائية، مزيج الكهرباء، الفاقد في الشبكة، تركيا مقابل مصر، وجنوب أفريقيا والفحم.
4. **الفحم والاحتياطيات (35–40):** توقف إنتاج الفحم في مصر، استهلاك بدون إنتاج، جنوب أفريقيا، سنوات الاحتياطي، **الاحتياطي بيتحرك بقفزات**، وحصة الفحم من الطاقة.
5. **الانبعاثات وكثافة الكربون (41–47):** مسار الانبعاثات، كثافة الكربون، تفكيك الانبعاثات حسب الوقود، الانبعاثات مقابل الطاقة، الغاز مقابل الكثافة، مصر والسعودية، وأكبر قفزة سنوية.
6. **عبر الدول وإلى الأمام (48–57):** مصر بالنسبة لحجمها، مقابل وسيط الجيران، إسقاط النفط والغاز والمتجددة، ثلاثة سيناريوهات، وسنوات الاكتفاء الذاتي.
7. **التجارة والاعتماد على الخارج (58–65):** تحول مصر من مصدّر لغاز مستورد (‎+18.32 مليار م³ سنة 2009 إلى ‎−19.54 سنة 2025، والعبور 2015)، نسبة الاستيراد من الاستهلاك (33.7% في 2025)، الاعتماد في الدول الاثنتي عشرة، فجوة النفط (221.2 ألف برميل/يوم = 26.7% من الاستهلاك)، مزيج المنتجات، **فحص ميزان الغاز**، ترتيب المصدرين والمستوردين، **وفجوة النفط والغاز بوحدة واحدة** (11.3 مقابل 18.2 مليون طن مكافئ).
8. **الكثافة والكفاءة (66–73):** كثافة الكربون في الطاقة، انبعاثات الكيلوواط ساعة مع تحذير الدول المستوردة للكهرباء، **الفاقد والاستهلاك الذاتي (47 تيراواط ساعة = 20.7% في 2025)**، **عامل القدرة (66.1% في 2010 → 41.0% في 2025)**، الاكتفاء الذاتي من الطاقة، نسبة الكهربة، تركيا ومصر في المتجددة، و**علاقة شبكة الغاز باستيراد الغاز**.
9. **مزيج الكهرباء (74–81):** تركيز المزيج، الغاز اللي حل مكان المائية، الشمس والرياح (13.1 تيراواط ساعة = 5.8%)، **تركيا: المتجددة عدّت الفحم سنة 2019**، جنوب أفريقيا، السعودية (187.8 تيراواط ساعة من النفط = 40.2%)، الأردن والمغرب، و**مجموع الوقود مقابل الإجمالي**.
10. **الترتيب بين الدول (82–89):** الانبعاثات وتركيزها (أكبر ثلاث = 70.3%)، الكثافة لكل طن طاقة، ترتيب مصر في النفط (الثالث، 10.3%) والغاز والكهرباء، احتياطيات الفحم (46 سنة إنتاج لجنوب أفريقيا)، نمو الطاقة، **وإيه اللي اتغير أكتر في مصر من 2000**.
11. **جودة السلاسل والثغرات (90–96):** **43 ثغرة سنة·دولة**، **256 زوجاً من 535 إنتاج غاز = استهلاك بالضبط**، **انكسار المازوت (231.5 → 24.9 → 132.2)**، قفزات الاحتياطي، بدايات السلاسل، **آخر سنة مختلفة لكل سلسلة**، وحالات الاستيراد الأكبر من الاستهلاك.
12. **سيناريوهات وحسابات عكسية (97–104):** استيراد الغاز لسنة 2030 ومن يعدّي 50%، فجوة النفط 2035 والمعدل المطلوب، حصة المتجددة 2035 والمطلوب لـ20%، انبعاثات 2035 والمطلوب لخفض 20%، قدرة الكهرباء المطلوبة 2035، **سنة نفاد فحم جنوب أفريقيا**، نزول إنتاج الغاز المصري، **واعتماد مصر على الطاقة المستوردة سنة 2030**.

### البيانات والمنهج
- **المصدر:** إدارة معلومات الطاقة الأمريكية (EIA) — إحصاءات الطاقة الدولية.
- **مسار التحميل المستخدم:** `https://www.eia.gov/opendata/bulk/INTL.zip` (ملف التحميل المجمّع الرسمي، داخله `INTL.txt`، سجل JSON لكل سلسلة، 82,579 سجلاً في نسخة ديسمبر 2026).
- **إصدار البيانات:** أحدث `last_updated` في السلاسل المستخدمة 2026-12-15، والملف بتاريخ 2026-12-18.
- **الترخيص كما تعلنه الوكالة:** بيانات الحكومة الأمريكية **ملك عام** وغير محمية بحقوق نشر؛ EIA تطلب ذكر المصدر مع تاريخ النشر، وشعارها علامة تجارية مسجلة لا يجوز استخدامها.
- **مطابقة السلاسل:** كل مؤشر بيتحدد بكود المنتج والنشاط والوحدة وكود الدولة، والبرنامج بياخد **الرقم الكلي** حيث يوجد كلي (مثال: «النفط والسوائل الأخرى» <code>53-1</code> وليس «الخام» <code>57-1</code>).
- **الفراغات:** أي قيمة `--` أو `NA` في الملف بتتسجل فراغ، ومفيش أي ملء أو استيفاء.
- **مفيش أسعار ومفيش احتياطيات نفط أو غاز في هذه المجموعة** — الملف فيه احتياطيات فحم فقط.
- **التحويلات:** الغاز من مليار م³ إلى طن مكافئ والنفط من برميل إلى طن مكافئ بيتاخدوا من زوج السلاسل اللي الوكالة بتنشره بالوحدتين، والمعامل الضمني مكتوب في التحليل 65 مع الفرق عن المعامل النظري.

### التحقق
- **68 رقماً** اتراجعوا **مستقلين** بسكربت `verify.py`:
  - **30 رقماً** من جداول السلاسل: السكربت بيقرأ ملف EIA الخام من جديد بكوده الخاص، ويقارن باللقطة، وبعدين يفتح التطبيق في Chrome ويقرأ الرقم المطبوع.
  - **38 رقماً** من التحليلات (منها **26 من التحليلات الجديدة 58–103**): السكربت بيعيد حساب كل رقم بحساباته الخاصة من القيم الخام، ويقارنه بالرقم اللي التحليل بيطبعه في المتصفح.
  - **68/68 مطابق**.
- **اختبار ذاتي** (`?selftest=1`): بيلف على الشاشات الست في اللغتين، **يضبط كل تحكم على كل قيمة بيقدمها** (551 تفاعل بالعربي و620 بالإنجليزي)، **يضغط كل زرار** (121 ضغطة لكل لغة)، **يفتح كل تحليل** (104)، يفتح كل شرح، وينسخ رابط كل تحليل: **0 خطأ JavaScript**، 438 رقماً معروضاً، 104 معادلات، 104 خلاصات.
- **أخطاء وخصائص بيانات حقيقية اتلقطت:**
  1. سلسلة «استهلاك المنتجات النفطية المكررة» (<code>54-2</code>) **مطابقة تماماً** لسلسلة «استهلاك النفط والسوائل» (<code>5-2</code>) في كل سنة ولكل الدول — اتشالت من المؤشرات، والفحص في التحليل 12.
  2. **إنتاج الغاز = استهلاك الغاز بالضبط** في 256 زوجاً من 535، وثلاث دول (السعودية والسودان وفلسطين) كل سنينها متطابقة — يعني السلسلتين مش مصدرين مستقلين (التحليل 91).
  3. **المازوت في مصر**: 231.5 ألف برميل/يوم (2014) → 24.9 (2020) → 132.2 (2025): انكسار مش سلوك (التحليل 92).
  4. **الاستيراد أكبر من الاستهلاك** في 17 حالة سنة·دولة، منها المغرب 101.7% (التحليلان 60 و96).
  5. **إجمالي السوائل في مصر 1990 أقل من الخام + سوائل الغاز بـ41.7 ألف برميل/يوم**، والفرق اتقفل بعدها (التحليل 96).
  6. **43 ثغرة سنة·دولة** داخل المدى المنشور، والتحليل 90 بيسمّيها مؤشراً بمؤشر.
  7. **آخر سنة مختلفة بين السلاسل**: إجمالي الطاقة بينتهي 2024 والباقي 2025، فأي نسبة بتجمع مؤشرين لازم تتحسب في سنة موجودة في الاتنين (التحليل 95).
  8. احتياطي الفحم **بيتحرك بقفزات** (مصر 17.6 → 200.6، جنوب أفريقيا ‎−69%) — مراجعات محاسبية مش استخراج (التحليل 93).
- **مراجعة بصرية:** 16 صورة حقيقية (6 شاشات + نوعا المحاكاة الجديدان × عربي/إنجليزي) اتراجعوا بعد البناء.

### الملفات
`EIA-Energy.html`، `README.md`، `LOG.md`، `CODE-GUIDE.md`، `screenshots/` (16 صورة PNG)، `build/` (الهيكل، أجزاء JS، ملفات التحليلات، `build.py`)، `build_snapshot.py`، `data/snapshot.json`، `data/raw-extract.csv`، `data/verification.json`، `verify.py`، وملف المصدر المضغوط.

### ملاحظات تشغيل
- افتح `EIA-Energy.html` بالدبل كليك. أي متصفح حديث. مفيش سيرفر ولا إنترنت.
- اللغة الافتراضية بتتحدد من أعلى الصفحة وبتتحفظ في المتصفح.
- للاختبار الذاتي: افتح الملف وضيف `?selftest=1` في آخر العنوان؛ النتيجة تظهر في الصفحة وفي `window.__SELFTEST__`.

---

## English

### What this is
One app, one HTML file, opened by double click, offline, no installation. It carries a snapshot of the **International Energy Statistics** of the U.S. Energy Information Administration: **28 energy indicators** (oil, gas and coal production, consumption and trade, electricity by fuel, total energy, emissions) for Egypt and **11 comparison countries**, from 1973 (where EIA publishes) to the latest published year (2025 for most series, 2024 for total energy).

**File:** `EIA-Energy.html` (about 952 KB, with the data stored inside it).

### Screens
| Screen | What it holds |
|---|---|
| Overview | Egypt's latest value for 8 indicators, sentences computed from the numbers, a production-against-consumption chart 1980–2025, and a coverage table (first year, last year, missing years) |
| Series | One indicator and any of the twelve countries, year by year: chart, table, and the missing years named |
| Country comparison | The same indicator across twelve countries at each one's latest year, horizontal bars plus a table of the distance to the highest and lowest |
| Simulation | **Three kinds of calculation**: one indicator at a rate, a share of one indicator in another, and two indicators crossing. Each prints its formula with its own numbers, separates measured from projected, and runs the same formula backwards to a target |
| Analyses | **104 numbered analyses** in 12 sections, each with computed figures, its formula with real numbers substituted, its assumption, and a conclusion drawn from the data |
| Sources & method | Publisher, licence, file version, how it was downloaded, the limits of the data, and a CSV export of everything |

### What was asked and what is here
- **One file that opens by double click and runs offline** — all data are stored inside the file; there is no network request at run time.
- **Arabic and English** with a switch and **a configurable default language** saved in the browser, full RTL.
- **A plain explanation** (collapsed, opens on click) on **every screen, chart, table, control, indicator and analysis**: what it measures, an everyday analogy, where the numbers come from, and why it matters.
- **Every figure names its indicator and year**, with the EIA series code underneath.
- **A missing year is a gap, not a zero**: the line breaks at the gap, the table shows a dash, and each screen names the missing years.
- **Projections are labelled**, the formula is printed, and measured is separated from projected in every table and chart (solid line against dashed). No projected number is attributed to EIA.
- **Reverse calculations** in the simulation screen and in the scenario analyses: the rate needed to reach a target, and when two indicators cross.
- **CSV export** from every screen, from every simulation type, and all data from the sources screen.
- **No causal claims**: the analyses describe and state explicitly what a correlation does and does not show.

### Analyses (104 in 12 sections)
1. **Oil and liquids (1–12).**
2. **Natural gas (13–23).**
3. **Electricity and renewables (24–34).**
4. **Coal and reserves (35–40).**
5. **Emissions and carbon intensity (41–47).**
6. **Across countries and forward (48–57).**
7. **Trade and import dependence (58–65):** Egypt's switch from gas exporter to importer (+18.32 bcm in 2009 to −19.54 bcm in 2025, crossing in 2015), the import share of consumption (33.7% in 2025), dependence across the twelve, the oil gap (221.2 kb/d, 26.7% of consumption), the product mix, a **gas-balance consistency check**, the exporter/importer ranking, and **oil against gas in one unit** (11.3 against 18.2 MTOE).
8. **Intensity and efficiency (66–73):** the carbon intensity of energy, emissions per kilowatt-hour with a warning for electricity importers, **losses and own use (47 TWh, 20.7%, in 2025)**, **the capacity factor (66.1% in 2010 to 41.0% in 2025)**, energy self-sufficiency, the electrification ratio, Türkiye against Egypt on renewables, and **whether a gas-fired grid means imported gas**.
9. **The generation mix (74–81):** mix concentration, the gas that replaced hydro, solar and wind (13.1 TWh, 5.8%), **Türkiye's renewables passing coal in 2019**, South Africa, Saudi Arabia (187.8 TWh from oil, 40.2%), Jordan and Morocco, and **the fuel parts against the total**.
10. **Ranking across countries (82–89):** emissions and their concentration (top three = 70.3%), carbon per tonne of energy, Egypt's rank in oil (third, 10.3%), gas and electricity, coal reserves (46 years of output in South Africa), energy growth, and **what changed most in Egypt since 2000**.
11. **Series quality and gaps (90–96):** **43 country-year gaps**, **256 of 535 gas pairs where production equals consumption exactly**, **the heavy fuel oil break (231.5 → 24.9 → 132.2)**, reserve jumps, series start years, **the different last years**, and cases where imports exceed consumption.
12. **Scenarios and reverse calculations (97–104):** gas imports to 2030 and when they pass half of consumption, the oil gap in 2035 and the rate that would hold it, the renewable share in 2035 and the rate for 20%, emissions in 2035 and the rate for a 20% cut, the capacity electricity needs in 2035, **the year South African coal runs out**, the decline in Egyptian gas output, and **Egypt's imported-energy dependence in 2030**.

### Data and method
- **Source:** U.S. Energy Information Administration — International Energy Statistics.
- **Download path used:** `https://www.eia.gov/opendata/bulk/INTL.zip` (the official bulk file, containing `INTL.txt`: one JSON record per series, 82,579 records in the December 2026 file).
- **Dataset version:** latest `last_updated` in the series used is 2026-12-15; the file is dated 2026-12-18.
- **Licence as EIA states it:** U.S. government data are **public domain**; EIA asks for an acknowledgment including the publication date, and its logo is a registered trademark that may not be used.
- **Series matching:** each indicator is identified by product-activity code, unit code and country code, and the app takes the **total** where a total exists (for example <code>53-1</code> rather than <code>57-1</code> for total liquids).
- **Gaps:** any `--` or `NA` in the file becomes a gap; nothing is filled or interpolated.
- **No prices and no oil or gas reserves in this dataset** — only coal reserves exist in this file.
- **Conversions:** gas from bcm to oil equivalent and oil from barrels to oil equivalent use the pairs of series EIA publishes in both units; the implied factor is printed in analysis 65 with its distance from the theoretical value.

### Verification
- **68 figures independently re-checked** by `verify.py`:
  - **30 series figures**: the script re-parses the raw EIA file with its own code, compares with the snapshot, then opens the app in Chrome and reads the number printed in the table.
  - **38 analysis figures** (**26 of them from the new analyses 58–103**): the script recomputes each figure with its own arithmetic from the raw values and compares it with the number the rendered analysis prints in the browser.
  - **68/68 match**.
- **Self-test** (`?selftest=1`): walks all six screens in both languages, **sets every control to every value it offers** (551 interactions in Arabic, 620 in English), **clicks every button** (121 clicks per language), **opens every analysis** (104), opens every explanation and copies every analysis link: **0 JavaScript errors**, 438 figures rendered, 104 formulas, 104 conclusions.
- **Real data properties and problems found:**
  1. "Refined petroleum products consumption" (<code>54-2</code>) is **identical** to "petroleum and other liquids consumption" (<code>5-2</code>) in every year and country — hidden from the pickers, with the check in analysis 12.
  2. **Gas production equals gas consumption exactly** in 256 of 535 pairs, and three countries (Saudi Arabia, Sudan, Palestine) match in every year: the two series are not independent sources (analysis 91).
  3. **Egypt's heavy fuel oil**: 231.5 kb/d (2014) → 24.9 (2020) → 132.2 (2025), a break rather than behaviour (analysis 92).
  4. **Imports above consumption** in 17 country-years, Morocco at 101.7% (analyses 60 and 96).
  5. **Egypt's 1990 total liquids are 41.7 kb/d below crude plus plant liquids**, a gap that closed afterwards (analysis 96).
  6. **43 country-year gaps** inside the published span, named indicator by indicator in analysis 90.
  7. **Different last years**: total energy ends in 2024 and the rest in 2025, so any ratio combining two indicators must use a year where both exist (analysis 95).
  8. Coal reserves **move in jumps** (Egypt 17.6 → 200.6, South Africa −69%) — accounting revisions, not extraction (analysis 93).
- **Visual check:** 16 real screenshots (6 screens plus the two new simulation types, in Arabic and English) reviewed after the build.

### Files
`EIA-Energy.html`, `README.md`, `LOG.md`, `CODE-GUIDE.md`, `screenshots/` (16 PNG), `build/` (shell, JS parts, analysis files, `build.py`), `build_snapshot.py`, `data/snapshot.json`, `data/raw-extract.csv`, `data/verification.json`, `verify.py`, and the source zip.

### Run notes
- Open `EIA-Energy.html` by double click. Any modern browser. No server and no internet.
- The default language is set at the top of the page and saved in the browser.
- For the self-test: open the file with `?selftest=1` appended; the report appears on the page and in `window.__SELFTEST__`.

## لينكس / Linux

```bash
bash run.sh
# ثم افتح http://localhost:8000/EIA-Energy.html في المتصفح
```

نفس الخطوات من شِل: السكربت يبدأ سيرفر محلي على المنفذ 8000 (غيّره بـ `PORT=9000 bash run.sh`).

```bash
bash run.sh
# then open http://localhost:8000/EIA-Energy.html in the browser
```

The same steps from a shell: the script starts a local server on port 8000 (change it with `PORT=9000 bash run.sh`).
