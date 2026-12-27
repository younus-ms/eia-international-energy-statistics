/* ============================================================================
   Part 2b: what each oil and gas indicator measures, in plain words
   ========================================================================== */
var INDEX = {};

INDEX.oilprod = {
 what: ["كل السوائل النفطية اللي اتطلعت من الأرض أو من المعامل في السنة: النفط الخام، وسوائل الغاز الطبيعي، وسوائل أخرى، وربح المعالجة في المصفاة. الرقم ده هو الإجمالي، وكل مكوّن له سلسلة منفصلة عند الوكالة.",
        "All liquid petroleum produced in the year: crude oil, natural gas plant liquids, other liquids, and refinery processing gain. This is the total; each component has its own separate series."],
 ana: ["زي ما تحسب إجمالي محصول مزرعة: قمح وشعير وذرة مع بعض في رقم واحد، وتحت كل نوع رقم لوحده.",
       "Like counting a farm's whole harvest: wheat, barley and maize in one number, with each crop also listed separately."],
 where: ["EIA، سلسلة <code>53-1</code> بوحدة ألف برميل يومياً. لمصر تبدأ 1973، وللباقي 1980 في الغالب. الرقم تقدير من مصادر حكومية وتجارية، ومش عدّ لكل بئر.",
         "EIA series <code>53-1</code> in thousand barrels per day. Starts 1973 for Egypt and mostly 1980 for the others. It is an estimate compiled from government and commercial sources, not a count of every well."],
 why: ["أول رقم بيتسأل عنه أي بلد منتج: كام بنطلع؟ ولما ينزل، معناها إن هامش التصدير بيتقل أو الاستيراد بيزيد.",
       "The first question asked of any producer: how much do we lift? When it falls, the export margin shrinks or imports rise."]
};
INDEX.oilcons = {
 what: ["كل السوائل النفطية المستهلكة داخل البلد في السنة، بما فيها البنزين والسولار والمازوت ووقود الطائرات وغاز البترول المسال والسوائل المستخدمة في الصناعة.",
        "All liquid petroleum consumed inside the country in the year, including gasoline, diesel, fuel oil, jet fuel, LPG and liquids used by industry."],
 ana: ["زي عداد البنزين في العربية: بيقول انت بتحرق كام، مش كام في التانك.",
       "Like a car's fuel gauge: it says how much you are burning, not how much is in the tank."],
 where: ["EIA، سلسلة <code>5-2</code>، ألف برميل يومياً، 1980–2025. تشمل الوقود الحيوي الممزوج والمنتجات المستخدمة في توليد الكهرباء.",
         "EIA series <code>5-2</code>, thousand barrels per day, 1980–2025. It includes blended biofuels and products burned for power generation."],
 why: ["لما الاستهلاك يزيد أسرع من الإنتاج، البلد بيتحول لمستورد. الرقم ده هو الطرف التاني من معادلة الأمان الطاقي.",
       "When consumption grows faster than production, the country turns importer. This number is the other side of the energy-security equation."]
};
INDEX.crude = {
 what: ["النفط الخام والمكثفات فقط، بدون سوائل الغاز ولا سوائل أخرى. ده المكوّن الأكبر عادةً في إجمالي السوائل، ومش هو الإجمالي نفسه.",
        "Crude oil and lease condensate only, excluding plant liquids and other liquids. Usually the largest component of the liquids total, and not the total itself."],
 ana: ["زي ما تفرّق بين اللبن الخام واللبن المعبأ: الاتنين لبن، لكن الرقم اللي في التقرير بيتكلم عن واحد منهم.",
       "Like distinguishing raw milk from bottled milk: both are milk, but the figure in the report is about one of them."],
 where: ["EIA، سلسلة <code>57-1</code>، ألف برميل يومياً. التغطية مختلفة: 1973 لبعض الدول، و2003–2004 لتركيا والأردن وفلسطين.",
         "EIA series <code>57-1</code>, thousand barrels per day. Coverage differs: 1973 for some countries, 2003–2004 for Türkiye, Jordan and Palestine."],
 why: ["عشان ماتقارنش الخام بالإجمالي وتطلع بنتيجة غلط. لو حد قال «إنتاج مصر من النفط» لازم تحدد أي رقم يقصد.",
       "So you do not compare crude with the total and reach a wrong conclusion. Anyone saying “Egypt's oil production” must say which of the two they mean."]
};
INDEX.ngpl = {
 what: ["سوائل بتستخلص من الغاز الطبيعي في معامل المعالجة: الإيثان والبروبان والبيوتان والمكثفات. بتتحسب ضمن إجمالي السوائل النفطية، مع إن أصلها غاز.",
        "Liquids extracted from natural gas at processing plants: ethane, propane, butane and condensates. They count inside the petroleum liquids total even though their origin is gas."],
 ana: ["زي ما تحسب عصر البرتقال: العصير مش برتقالة، لكنه بيتحسب ضمن محصول البرتقال في المزرعة.",
       "Like counting orange juice: juice is not an orange, but it counts within the farm's orange output."],
 where: ["EIA، سلسلة <code>58-1</code>، ألف برميل يومياً. تبدأ 1984 لمصر، و2004 لكثير من دول المقارنة.",
         "EIA series <code>58-1</code>, thousand barrels per day. Starts 1984 for Egypt and 2004 for many peers."],
 why: ["دول الخليج بتطلّع جزء كبير من سوائلها من الغاز مش من الخام. تجاهل ده بيخلي مقارنة الإنتاج مضللة.",
       "Gulf countries draw a large part of their liquids from gas rather than crude. Ignoring that makes production comparisons misleading."]
};
INDEX.refcons = {
 what: ["سلسلة منشورة باسم «استهلاك المنتجات النفطية المكررة». البرنامج فحصها ولقاها مطابقة تماماً لسلسلة استهلاك النفط والسوائل الأخرى في كل سنة وكل دولة، فمش بيعرضها كمؤشر منفصل عشان مايتحسبش الرقم مرتين.",
        "A series published as “refined petroleum products consumption”. The app checked it and found it identical to the petroleum and other liquids consumption series in every year and country, so it is not offered as a separate indicator to avoid double counting."],
 ana: ["زي ما تلاقي نفس الفاتورة متسجلة مرتين في الدفتر: الرقم صح، لكن جمعه مرتين بيطلع ضعف الحقيقة.",
       "Like finding the same invoice entered twice in the ledger: the number is right, but adding it twice doubles the truth."],
 where: ["EIA، سلسلة <code>54-2</code>. الفحص: الفرق الأقصى بينها وبين <code>5-2</code> = صفر في 46 سنة لكل الدول الاثنتي عشرة.",
         "EIA series <code>54-2</code>. The check: the largest difference against <code>5-2</code> is zero across 46 years for all twelve countries."],
 why: ["ده مثال على خطأ بيانات حقيقي كان ممكن يدخل البرنامج لو اتاخد بالاسم بس. التحليل رقم 12 بيوضح الفحص بالأرقام.",
       "This is an example of a real data trap that would have entered the app if series were taken by name alone. Analysis 12 shows the check with numbers."]
};
INDEX.gasoline = {
 what: ["البنزين المستهلك في السيارات والدراجات في السنة، بكل درجاته.",
        "Motor gasoline consumed by cars and motorcycles in the year, all grades."],
 ana: ["زي ما تعد كام لتر بنزين اتصب في عربيات الحي في سنة.",
       "Like counting how many litres of petrol went into the neighbourhood's cars in a year."],
 where: ["EIA، سلسلة <code>62-2</code>، ألف برميل يومياً، 1980–2025.",
         "EIA series <code>62-2</code>, thousand barrels per day, 1980–2025."],
 why: ["أكتر منتج بيحس بيه الناس في السعر، وبيتحرك مع عدد العربيات وطريقة الدعم.",
       "The product people feel most in price, moving with car numbers and subsidy policy."]
};
INDEX.distillate = {
 what: ["السولار وزيت الغاز: وقود الشاحنات والنقل الثقيل والمولدات وبعض المصانع والزراعة.",
        "Diesel and gas oil: fuel for trucks, heavy transport, generators, some factories and farming."],
 ana: ["زي ما تفرّق بين بنزين العربية الصغيرة وسولار الشاحنة: الاتنين وقود، لكن الاستخدام مختلف تماماً.",
       "Like separating a small car's petrol from a truck's diesel: both are fuel, but the use is completely different."],
 where: ["EIA، سلسلة <code>65-2</code>، ألف برميل يومياً، 1980–2025.",
         "EIA series <code>65-2</code>, thousand barrels per day, 1980–2025."],
 why: ["بيتحرك مع النشاط الاقتصادي والنقل. لما ينزل، غالباً الحركة والمصانع نزلت معاه.",
       "It tracks economic activity and transport. When it falls, movement and factories usually fell with it."]
};
INDEX.resid = {
 what: ["المازوت: زيت الوقود الثقيل المستخدم في بعض محطات الكهرباء والمصانع والسفن.",
        "Residual fuel oil: heavy fuel used in some power stations, factories and ships."],
 ana: ["زي ما تحرق خشب قديم في مدفأة: رخيص ومتاح، لكنه بيدخّن أكتر.",
       "Like burning old wood in a stove: cheap and available, but it smokes more."],
 where: ["EIA، سلسلة <code>66-2</code>، ألف برميل يومياً، 1980–2025.",
         "EIA series <code>66-2</code>, thousand barrels per day, 1980–2025."],
 why: ["نزوله عادة معناه إن الكهرباء اتحولت للغاز أو إن المصانع اتغيرت. صعوده معناه ضغط على الشبكة أو نقص غاز.",
       "A fall usually means power moved to gas or industry changed. A rise means pressure on the grid or a gas shortfall."]
};
INDEX.lpg = {
 what: ["غاز البترول المسال: أسطوانات البوتاجاز والاستخدام المنزلي والتجاري وبعض المركبات.",
        "Liquefied petroleum gas: cooking-gas cylinders, household and commercial use, and some vehicles."],
 ana: ["زي ما تحسب أنابيب الغاز اللي بتدخل البيوت: رقم صغير في الحجم، لكنه بيمس كل بيت.",
       "Like counting the gas cylinders entering homes: small in volume, but it touches every household."],
 where: ["EIA، سلسلة <code>67-2</code>، ألف برميل يومياً، 1980–2025.",
         "EIA series <code>67-2</code>, thousand barrels per day, 1980–2025."],
 why: ["مؤشر على التحول للغاز في الطبخ والتدفئة، وعلى حجم الدعم الموجه للأسطوانات.",
       "An indicator of the shift to gas for cooking and heating, and of the subsidy attached to cylinders."]
};
INDEX.gasprod = {
 what: ["الغاز الطبيعي الجاف اللي اتنتج في السنة، بعد فصل السوائل والشوائب. الوحدة مليار متر مكعب.",
        "Dry natural gas produced in the year, after liquids and impurities are removed. Unit: billion cubic metres."],
 ana: ["زي ما تقيس كام متر مكعب غاز خرج من البئر بعد تنقيته، مش قبل.",
       "Like measuring how many cubic metres came out of the well after cleaning, not before."],
 where: ["EIA، سلسلة <code>26-1</code>، مليار متر مكعب، 1980–2025.",
         "EIA series <code>26-1</code>, billion cubic metres, 1980–2025."],
 why: ["الغاز بقى الوقود الأساسي لتوليد الكهرباء في مصر ودول كتير، فالإنتاج هو أول عامل في أمن الكهرباء.",
       "Gas has become the main fuel for power generation in Egypt and many peers, so production is the first factor in electricity security."]
};
INDEX.gascons = {
 what: ["كل الغاز الطبيعي المستهلك داخل البلد: كهرباء، مصانع، منازل، وضغط الشبكة.",
        "All natural gas consumed inside the country: power, industry, homes, and network use."],
 ana: ["زي ما تحسب كام غاز دخل البيت والمصنع والمحطة في سنة واحدة.",
       "Like counting the gas that entered homes, factories and power stations in one year."],
 where: ["EIA، سلسلة <code>26-2</code>، مليار متر مكعب، 1980–2025.",
         "EIA series <code>26-2</code>, billion cubic metres, 1980–2025."],
 why: ["لما الاستهلاك يسبق الإنتاج، البلد بيستورد. الفرق بين الرقمين هو اللي بيحدد التصدير أو الاستيراد.",
       "When consumption outruns production, the country imports. The gap between the two decides exports or imports."]
};
INDEX.gasimp = {
 what: ["الغاز الطبيعي اللي دخل البلد من الخارج، بالأنابيب أو في صورته المسالة (LNG)، في السنة.",
        "Natural gas entering the country from abroad, by pipeline or as liquefied natural gas (LNG), in the year."],
 ana: ["زي ما تحسب كام شاحنة غاز جت من بره الحي لما المخزون المحلي مكفاش.",
       "Like counting the gas trucks that came from outside the neighbourhood when local stock ran short."],
 where: ["EIA، سلسلة <code>26-3</code>، مليار متر مكعب، 1990–2025.",
         "EIA series <code>26-3</code>, billion cubic metres, 1990–2025."],
 why: ["صفر واردات معناها اكتفاء ذاتي. الواردات بتكلفة بالعملة الصعبة وبتعرض البلد لتقلبات السوق.",
       "Zero imports means self-sufficiency. Imports cost hard currency and expose the country to market swings."]
};
INDEX.gasexp = {
 what: ["الغاز الطبيعي اللي خرج من البلد للخارج، بالأنابيب أو مسالاً، في السنة.",
        "Natural gas leaving the country, by pipeline or liquefied, in the year."],
 ana: ["زي ما تحسب كام شاحنة غاز خرجت من الحي للبيع بره.",
       "Like counting the gas trucks that left the neighbourhood for sale outside."],
 where: ["EIA، سلسلة <code>26-4</code>، مليار متر مكعب، 1990–2025.",
         "EIA series <code>26-4</code>, billion cubic metres, 1990–2025."],
 why: ["الصادرات مصدر عملة صعبة، لكنها بتنافس الاستهلاك المحلي على نفس الجزيئات. لما الاستهلاك يزيد، التصدير بينزل.",
       "Exports earn hard currency but compete with domestic demand for the same molecules. When demand rises, exports fall."]
};
