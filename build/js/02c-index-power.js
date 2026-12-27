/* ============================================================================
   Part 2c: what each power, coal, energy and emissions indicator measures
   ========================================================================== */
INDEX.coalprod = {
 what: ["الفحم المستخرج من المناجم في السنة، بكل أنواعه، بوحدة ألف طن متري.",
        "Coal mined in the year, all types, in thousand metric tons."],
 ana: ["زي ما تحسب كام عربية فحم طلعت من المنجم في سنة.",
       "Like counting how many truckloads of coal left the mine in a year."],
 where: ["EIA، سلسلة <code>7-1</code>، ألف طن متري، 1980–2025.",
         "EIA series <code>7-1</code>, thousand metric tons, 1980–2025."],
 why: ["الفحم أرخص وقود وأكترهم تلويثاً. الإنتاج بيقول حجم الاعتماد عليه في الصناعة والكهرباء.",
       "Coal is the cheapest fuel and the dirtiest. Production shows how much industry and power depend on it."]
};
INDEX.coalcons = {
 what: ["الفحم المستهلك في السنة: محطات كهرباء، مصانع أسمنت وصلب، وأغراض أخرى.",
        "Coal consumed in the year: power stations, cement and steel plants, and other uses."],
 ana: ["زي ما تحسب كام عربية فحم دخلت المصنع، مش كام اتطلع من المنجم.",
       "Like counting coal entering the factory, not leaving the mine."],
 where: ["EIA، سلسلة <code>7-2</code>، ألف طن متري، 1980–2025.",
         "EIA series <code>7-2</code>, thousand metric tons, 1980–2025."],
 why: ["الفرق بين الإنتاج والاستهلاك هو التجارة. دولة بتستهلك أكتر مما بتنتج لازم تستورد.",
       "The gap between production and consumption is trade. A country consuming more than it mines must import."]
};
INDEX.coalres = {
 what: ["احتياطيات الفحم المثبتة القابلة للاستخراج اقتصادياً في نهاية السنة، بوحدة مليون طن قصير. مش كمية الفحم اللي في الأرض كلها، لكن اللي ينفع يتطلع بالسعر والتقنية الحالية.",
        "Proven coal reserves economically recoverable at year end, in million short tons. Not all the coal in the ground, only what can be extracted with current prices and technology."],
 ana: ["زي ما تحسب كام لتر في التانك وممكن توصل بيهم، مش كام لتر في خزان المحطة.",
       "Like counting how many litres are in your own tank and usable, not how much sits in the station's underground tank."],
 where: ["EIA، سلسلة <code>7-6</code>، مليون طن قصير. السلسلة في هذا الملف تبدأ 2008 فقط.",
         "EIA series <code>7-6</code>, million short tons. The series in this file starts in 2008 only."],
 why: ["الاحتياطي هو رصيد قابل للاستخدام، وسنوات الاستهلاك المتبقية بتتحسب منه. لكنه بيتعدل بتعديلات المحاسبة، مش كل سنة بحفر.",
       "Reserves are a usable balance and the remaining years of use are computed from them, but they move with accounting revisions, not annual drilling."]
};
INDEX.gen = {
 what: ["صافي الكهرباء المولدة في السنة من كل المصادر، بوحدة مليار كيلوواط·ساعة، بعد خصم استهلاك المحطات لنفسها.",
        "Net electricity generated in the year from all sources, in billion kWh, after subtracting the plants' own use."],
 ana: ["زي ما تحسب كام كيلوواط·ساعة خرجت من المحطة على الشبكة، مش كام اتولد في المولد قبل الخصم.",
       "Like counting the kWh that reached the grid, not what the generator produced before deductions."],
 where: ["EIA، سلسلة <code>2-12</code>، مليار كيلوواط·ساعة، 1980–2025.",
         "EIA series <code>2-12</code>, billion kWh, 1980–2025."],
 why: ["الكهرباء هي الصورة اللي الناس بتحس بيها بالطاقة. نموها أسرع من نمو أي وقود تاني في المنطقة.",
       "Electricity is the form of energy people feel directly. It is growing faster than any other fuel in the region."]
};
INDEX.eleccons = {
 what: ["الكهرباء المستهلكة فعلاً عند المستخدمين، بعد خصم الفاقد في النقل والتوزيع.",
        "Electricity actually consumed by users, after transmission and distribution losses."],
 ana: ["زي ما تقيس المية اللي وصلت للصنابير بعد ما جزء منها ضاع في المواسير.",
       "Like measuring the water that reached the taps after part of it leaked in the pipes."],
 where: ["EIA، سلسلة <code>2-2</code>، مليار كيلوواط·ساعة، 1980–2025.",
         "EIA series <code>2-2</code>, billion kWh, 1980–2025."],
 why: ["الفرق بين التوليد والاستهلاك هو الفاقد. فاقد كبير معناه وقود بيتحرق من غير ما حد ينتفع بيه.",
       "The gap between generation and consumption is loss. A large loss means fuel burned with nobody benefiting."]
};
INDEX.cap = {
 what: ["القدرة المركّبة: أقصى ما يمكن أن تنتجه المحطات في لحظة واحدة، بوحدة مليون كيلوواط. مش كمية الكهرباء المولدة، لكن سقفها.",
        "Installed capacity: the most the plants could produce at one moment, in million kW. Not the electricity generated, but its ceiling."],
 ana: ["زي ما تفرّق بين سرعة العربية القصوى والمسافة اللي قطعتها: الأولى سقف، والتانية اللي حصل فعلاً.",
       "Like separating a car's top speed from the distance it actually covered: one is a ceiling, the other what happened."],
 where: ["EIA، سلسلة <code>2-7</code>، مليون كيلوواط، 1980–2025.",
         "EIA series <code>2-7</code>, million kW, 1980–2025."],
 why: ["نسبة التوليد للقدرة بتقول هل المحطات مشغولة بكفاءة ولا واقفة جزء كبير من الوقت.",
       "Generation divided by capacity says whether plants are well used or idle much of the time."]
};
INDEX.gengas = {
 what: ["الكهرباء المولدة من حرق الغاز الطبيعي في السنة، بوحدة مليار كيلوواط·ساعة.",
        "Electricity generated by burning natural gas in the year, in billion kWh."],
 ana: ["زي ما تحسب كام كهرباء جت من الغاز، وكل وقود له عداد لوحده على نفس اللوحة.",
       "Like counting how much power came from gas, with each fuel on its own meter on the same board."],
 where: ["EIA، سلسلة <code>31-12</code>، مليار كيلوواط·ساعة. في هذا الملف تبدأ 2000 لمعظم الدول، و1980 لإسرائيل.",
         "EIA series <code>31-12</code>, billion kWh. In this file it starts in 2000 for most countries and 1980 for Israel."],
 why: ["الغاز هو الوقود الأساسي لتوليد الكهرباء في مصر. أي نقص فيه بينعكس فوراً على الشبكة.",
       "Gas is Egypt's main power-generation fuel. Any shortfall shows up on the grid immediately."]
};
INDEX.genoil = {
 what: ["الكهرباء المولدة من حرق النفط ومنتجاته في السنة.",
        "Electricity generated by burning oil and its products in the year."],
 ana: ["زي ما تشغّل مولد كهرباء بالسولار لما الغاز يقطع: أغلى، لكنه بيمشي.",
       "Like running a diesel generator when the gas is cut: dearer, but it runs."],
 where: ["EIA، سلسلة <code>32-12</code>، مليار كيلوواط·ساعة، من 2000 لمعظم الدول في هذا الملف.",
         "EIA series <code>32-12</code>, billion kWh, from 2000 for most countries in this file."],
 why: ["ارتفاع التوليد بالنفط علامة على ضغط الغاز أو نقص في الشبكة، وبيتعكس في فاتورة الوقود والانبعاثات.",
       "Rising oil-fired generation signals gas pressure or a grid shortfall, and shows up in the fuel bill and emissions."]
};
INDEX.gencoal = {
 what: ["الكهرباء المولدة من حرق الفحم في السنة.",
        "Electricity generated by burning coal in the year."],
 ana: ["زي ما تحسب كام كهرباء جت من الفحم، وده أرخص وقود وأكترهم انبعاثاً.",
       "Like counting how much power came from coal, the cheapest fuel and the highest emitter."],
 where: ["EIA، سلسلة <code>30-12</code>، مليار كيلوواط·ساعة، من 2000 لمعظم الدول في هذا الملف.",
         "EIA series <code>30-12</code>, billion kWh, from 2000 for most countries in this file."],
 why: ["جنوب أفريقيا بتولّد أغلب كهربتها من الفحم، ومصر شبه صفر. المقارنة بتوضح الفرق في كثافة الكربون.",
       "South Africa generates most of its power from coal while Egypt is near zero. The comparison shows the carbon intensity gap."]
};
INDEX.genhydro = {
 what: ["الكهرباء المولدة من المساقط المائية في السنة. في مصر، السد العالي هو المصدر الأساسي.",
        "Electricity generated from hydro in the year. In Egypt, the High Dam is the main source."],
 ana: ["زي ما تعتمد على مطر السنة: سنة غزيرة تعطي كهرباء أكتر، وسنة جفاف أقل، بنفس السد.",
       "Like depending on the year's rain: a wet year gives more power, a dry year less, from the same dam."],
 where: ["EIA، سلسلة <code>33-12</code>، مليار كيلوواط·ساعة، 1980–2025.",
         "EIA series <code>33-12</code>, billion kWh, 1980–2025."],
 why: ["المائية ثابتة تقريباً في مصر، فحصة المتجددة بتتحرك مع الشمس والرياح أكتر من المائية.",
       "Hydro is nearly flat in Egypt, so the renewable share moves with solar and wind rather than with hydro."]
};
INDEX.genren = {
 what: ["كل الكهرباء من المصادر المتجددة: مائية + شمسية + رياح + حيوية + حرارية أرضية، كما تجمعها EIA. تشمل المائية، فمش لازم تجمعها مع <code>33-12</code>.",
        "All renewable electricity: hydro + solar + wind + biomass + geothermal, as EIA aggregates it. It includes hydro, so it must not be added to <code>33-12</code>."],
 ana: ["زي ما تجمع كل الفواكه في سلة واحدة: السلة فيها تفاح وبرتقان، ومينفعش تضيف السلة للتفاح تاني.",
       "Like putting all fruit in one basket: the basket already holds apples and oranges, so you cannot add the basket to the apples again."],
 where: ["EIA، سلسلة <code>29-12</code>، مليار كيلوواط·ساعة، 1980–2025.",
         "EIA series <code>29-12</code>, billion kWh, 1980–2025."],
 why: ["حصة المتجددة من التوليد هي المقياس اللي بيتابع به العالم تحول الطاقة، ولازم تتحسب على الإجمالي مش على نفسها.",
       "The renewable share of generation is how the world tracks the energy transition, and it must be computed against the total, not against itself."]
};
INDEX.gensolar = {
 what: ["الكهرباء المولدة من الطاقة الشمسية في السنة، بوحدة مليار كيلوواط·ساعة.",
        "Electricity generated from solar in the year, in billion kWh."],
 ana: ["زي ما تحسب كام كهرباء جت من ألواح على السطوح ومحطات في الصحراء.",
       "Like counting power from rooftop panels and desert plants."],
 where: ["EIA، سلسلة <code>116-12</code>، مليار كيلوواط·ساعة، 1980–2025 (أصفار قبل أول محطة).",
         "EIA series <code>116-12</code>, billion kWh, 1980–2025 (zeros before the first plant)."],
 why: ["الشمس أسرع مصدر متجدد نمواً في المنطقة، ومن صفر تقريباً لرقم ملحوظ في عشر سنين.",
       "Solar is the fastest-growing renewable in the region, going from near zero to a visible number in ten years."]
};
INDEX.genwind = {
 what: ["الكهرباء المولدة من الرياح في السنة.",
        "Electricity generated from wind in the year."],
 ana: ["زي ما تعتمد على سرعة الهوا: مزرعة رياح في مكان مفتوح بتنتج أكتر من مكان محمي.",
       "Like depending on wind speed: a wind farm in open ground produces more than a sheltered one."],
 where: ["EIA، سلسلة <code>37-12</code>، مليار كيلوواط·ساعة، 1980–2025.",
         "EIA series <code>37-12</code>, billion kWh, 1980–2025."],
 why: ["مصر من أوائل دول المنطقة في الرياح، والرقم بيقول هل التوسع استمر ولا وقف.",
       "Egypt was among the region's early wind adopters; the number says whether expansion continued or stalled."]
};
INDEX.teprod = {
 what: ["كل الطاقة المنتجة في البلد بوحدة موحّدة: مليون طن مكافئ نفط، بغض النظر عن نوع الوقود.",
        "All energy produced in the country in one common unit: million tonnes of oil equivalent, regardless of fuel type."],
 ana: ["زي ما تحوّل كل الأكل في السلة لسعرات: تقدر تقارن تفاحة بكوباية لبن.",
       "Like converting everything in the basket to calories: you can compare an apple with a glass of milk."],
 where: ["EIA، سلسلة <code>44-1</code>، مليون طن مكافئ نفط، 1980–2024.",
         "EIA series <code>44-1</code>, million tonnes of oil equivalent, 1980–2024."],
 why: ["بيسمح بمقارنة إجمالي الطاقة بين دول مختلفة، لكنه بيخفي أي وقود هو الغالب.",
       "It lets you compare total energy across countries, but hides which fuel dominates."]
};
INDEX.tecons = {
 what: ["كل الطاقة المستهلكة في البلد بوحدة موحّدة، بما فيها الطاقة المستخدمة لتوليد الكهرباء.",
        "All energy consumed in the country in one common unit, including energy used to generate electricity."],
 ana: ["زي ما تحسب فاتورة الطاقة للبيت كله: كهرباء وغاز وبنزين في رقم واحد.",
       "Like adding up a household's whole energy bill: electricity, gas and petrol in one number."],
 where: ["EIA، سلسلة <code>44-2</code>، مليون طن مكافئ نفط، 1980–2024.",
         "EIA series <code>44-2</code>, million tonnes of oil equivalent, 1980–2024."],
 why: ["المقام الطبيعي لأي مؤشر كفاءة أو كثافة كربون. من غيره، رقم الانبعاثات لوحده مايقولش حاجة.",
       "The natural denominator for any efficiency or carbon-intensity measure. Without it, an emissions number alone says little."]
};
INDEX.co2 = {
 what: ["انبعاثات ثاني أكسيد الكربون من حرق الوقود الأحفوري في السنة، بوحدة مليون طن متري. مش شاملة الانبعاثات من الزراعة أو تغير استخدام الأراضي.",
        "CO2 emissions from burning fossil fuels in the year, in million metric tons. It excludes emissions from agriculture and land-use change."],
 ana: ["زي ما تحسب كام دخان طلع من مداخن المصانع والمحطات والعربيات، مش كل غاز البلد.",
       "Like counting the smoke from factory, plant and vehicle chimneys, not every gas in the country."],
 where: ["EIA، سلسلة <code>4008-8</code>، مليون طن متري CO₂، 1980–2025.",
         "EIA series <code>4008-8</code>, million metric tons CO₂, 1980–2025."],
 why: ["بيتحرك مع حرق الوقود مباشرة. قسمته على إجمالي الطاقة بتقول كام كربون في كل وحدة طاقة، وده مقياس لتركيبة الوقود.",
       "It moves directly with fuel burning. Dividing it by total energy gives carbon per unit of energy, a measure of the fuel mix."]
};
