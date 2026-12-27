#!/usr/bin/env python3
"""Build the offline snapshot for the EIA International Energy Statistics app.

Source file: INTL.zip from EIA's bulk download (https://www.eia.gov/opendata/bulk/INTL.zip),
which contains INTL.txt: one JSON record per series (82,023 records in the Dec 2026 file).

Every indicator below is addressed by its EIA product-activity code and unit, so the
stored series is one named series per country, not whichever row came last. The bulk
file has no sub-band dimensions (no age bands, no wealth quintiles); what it does have
is totals and their components as separate products (e.g. "Petroleum and other liquids"
vs "Crude oil"), and the list below deliberately takes the total where a total exists.
Records that carry "--" are stored as gaps: the year is left out, never filled.
"""
import json, os, collections, datetime, zipfile

ROOT = os.path.dirname(os.path.abspath(__file__))
BULK = os.path.join(ROOT, "INTL.txt")

CT = [("EGY", "مصر", "Egypt"), ("SAU", "السعودية", "Saudi Arabia"), ("MAR", "المغرب", "Morocco"),
      ("JOR", "الأردن", "Jordan"), ("TUR", "تركيا", "Türkiye"), ("ZAF", "جنوب أفريقيا", "South Africa"),
      ("LBY", "ليبيا", "Libya"), ("SDN", "السودان", "Sudan"), ("ISR", "إسرائيل", "Israel"),
      ("PSE", "فلسطين", "Palestine"), ("DZA", "الجزائر", "Algeria"), ("TUN", "تونس", "Tunisia")]

# key, product-activity, unit code, ar, en, unit_ar, unit_en, dec, note_ar, note_en
IND = [
 ("oilprod", "53-1", "TBPD", "إنتاج النفط والسوائل الأخرى", "Petroleum and other liquids production",
  "ألف برميل يومياً", "thousand barrels per day", 1,
  "المجموع الكامل للنفط والسوائل الأخرى (خام + سوائل الغاز الطبيعي + سوائل أخرى + معالجة المصفاة)، وهو الرقم الكلي وليس مكوّناً منه.",
  "The full petroleum-and-other-liquids total (crude + natural gas plant liquids + other liquids + refinery gain); the total, not a component."),
 ("oilcons", "5-2", "TBPD", "استهلاك النفط والسوائل الأخرى", "Petroleum and other liquids consumption",
  "ألف برميل يومياً", "thousand barrels per day", 1,
  "إجمالي الاستهلاك الداخلي للنفط والسوائل الأخرى.",
  "Total domestic consumption of petroleum and other liquids."),
 ("crude", "57-1", "TBPD", "إنتاج النفط الخام مع مكثفات الإيجار", "Crude oil including lease condensate production",
  "ألف برميل يومياً", "thousand barrels per day", 1,
  "مكوّن من إنتاج النفط الكلي: الخام والمكثفات فقط، بدون سوائل الغاز ولا سوائل أخرى.",
  "A component of total liquids: crude oil and lease condensate only, excluding plant liquids and other liquids."),
 ("ngpl", "58-1", "TBPD", "إنتاج سوائل الغاز الطبيعي", "Natural gas plant liquids production",
  "ألف برميل يومياً", "thousand barrels per day", 1,
  "سوائل تُستخلص من الغاز الطبيعي في معامل المعالجة. مكوّن من إجمالي السوائل.",
  "Liquids extracted from natural gas at processing plants. A component of the liquids total."),
 ("refcons", "54-2", "TBPD", "استهلاك المنتجات النفطية المكررة", "Refined petroleum products consumption",
  "ألف برميل يومياً", "thousand barrels per day", 1,
  "مجموع المنتجات المكررة المستهلكة؛ مكوّن من إجمالي استهلاك السوائل.",
  "Total refined products consumed; a component of the liquids consumption total.", True),
 ("gasoline", "62-2", "TBPD", "استهلاك البنزين", "Motor gasoline consumption",
  "ألف برميل يومياً", "thousand barrels per day", 1, "", ""),
 ("distillate", "65-2", "TBPD", "استهلاك السولار وزيت الغاز", "Distillate fuel oil consumption",
  "ألف برميل يومياً", "thousand barrels per day", 1, "", ""),
 ("resid", "66-2", "TBPD", "استهلاك المازوت (زيت الوقود الثقيل)", "Residual fuel oil consumption",
  "ألف برميل يومياً", "thousand barrels per day", 1, "", ""),
 ("lpg", "67-2", "TBPD", "استهلاك غاز البترول المسال (LPG)", "Liquefied petroleum gases (LPG) consumption",
  "ألف برميل يومياً", "thousand barrels per day", 1, "", ""),
 ("gasprod", "26-1", "BCM", "إنتاج الغاز الطبيعي الجاف", "Dry natural gas production",
  "مليار متر مكعب", "billion cubic metres", 2, "", ""),
 ("gascons", "26-2", "BCM", "استهلاك الغاز الطبيعي الجاف", "Dry natural gas consumption",
  "مليار متر مكعب", "billion cubic metres", 2, "", ""),
 ("gasimp", "26-3", "BCM", "واردات الغاز الطبيعي", "Dry natural gas imports",
  "مليار متر مكعب", "billion cubic metres", 2,
  "واردات بالأنابيب وغاز مسال معاً، كما تجمعها EIA.",
  "Pipeline and liquefied natural gas combined, as EIA reports them."),
 ("gasexp", "26-4", "BCM", "صادرات الغاز الطبيعي", "Dry natural gas exports",
  "مليار متر مكعب", "billion cubic metres", 2,
  "صادرات بالأنابيب وغاز مسال معاً، كما تجمعها EIA.",
  "Pipeline and liquefied natural gas combined, as EIA reports them."),
 ("coalprod", "7-1", "MT", "إنتاج الفحم", "Coal production",
  "ألف طن متري", "thousand metric tons", 0, "", ""),
 ("coalcons", "7-2", "MT", "استهلاك الفحم", "Coal consumption",
  "ألف طن متري", "thousand metric tons", 0, "", ""),
 ("coalres", "7-6", "MST", "احتياطيات الفحم", "Coal reserves",
  "مليون طن قصير", "million short tons", 0,
  "سلسلة الاحتياطيات في هذا الملف تبدأ 2008 فقط؛ السنوات قبلها غير منشورة في هذه اللقطة وتبقى فراغاً.",
  "The reserves series in this file starts in 2008 only; earlier years are not published in this snapshot and stay gaps."),
 ("gen", "2-12", "BKWH", "صافي توليد الكهرباء", "Electricity net generation",
  "مليار كيلوواط·ساعة", "billion kWh", 1, "", ""),
 ("eleccons", "2-2", "BKWH", "صافي استهلاك الكهرباء", "Electricity net consumption",
  "مليار كيلوواط·ساعة", "billion kWh", 1,
  "الاستهلاك بعد خصم الفاقد في الشبكة والتوزيع، فهو أقل من التوليد.",
  "Consumption after grid and distribution losses, so it is lower than generation."),
 ("cap", "2-7", "MK", "القدرة الكهربائية المركّبة", "Electricity installed capacity",
  "مليون كيلوواط", "million kW", 2, "", ""),
 ("gengas", "31-12", "BKWH", "توليد الكهرباء من الغاز الطبيعي", "Natural gas electricity net generation",
  "مليار كيلوواط·ساعة", "billion kWh", 1, "", ""),
 ("genoil", "32-12", "BKWH", "توليد الكهرباء من النفط", "Petroleum electricity net generation",
  "مليار كيلوواط·ساعة", "billion kWh", 1, "", ""),
 ("gencoal", "30-12", "BKWH", "توليد الكهرباء من الفحم", "Coal electricity net generation",
  "مليار كيلوواط·ساعة", "billion kWh", 1, "", ""),
 ("genhydro", "33-12", "BKWH", "توليد الكهرباء من المساقط المائية", "Hydroelectricity net generation",
  "مليار كيلوواط·ساعة", "billion kWh", 1, "", ""),
 ("genren", "29-12", "BKWH", "توليد الكهرباء من المصادر المتجددة", "Renewable electricity net generation",
  "مليار كيلوواط·ساعة", "billion kWh", 1,
  "المتجددة كلها (مائية + شمسية + رياح + حيوية + حرارية أرضية) كما تعرّفها EIA.",
  "All renewables (hydro + solar + wind + biomass + geothermal) as EIA defines them."),
 ("gensolar", "116-12", "BKWH", "توليد الكهرباء من الشمس", "Solar electricity net generation",
  "مليار كيلوواط·ساعة", "billion kWh", 2, "", ""),
 ("genwind", "37-12", "BKWH", "توليد الكهرباء من الرياح", "Wind electricity net generation",
  "مليار كيلوواط·ساعة", "billion kWh", 2, "", ""),
 ("teprod", "44-1", "MTOE", "إنتاج الطاقة الأولية", "Total energy production",
  "مليون طن مكافئ نفط", "million tonnes of oil equivalent", 2,
  "كل مصادر الطاقة مع بعض، بوحدة موحّدة. آخر سنة في هذا الملف 2024.",
  "All energy sources together in one unit. The latest year in this file is 2024."),
 ("tecons", "44-2", "MTOE", "استهلاك الطاقة الأولية", "Total energy consumption",
  "مليون طن مكافئ نفط", "million tonnes of oil equivalent", 2,
  "كل مصادر الطاقة مع بعض، بوحدة موحّدة. آخر سنة في هذا الملف 2024.",
  "All energy sources together in one unit. The latest year in this file is 2024."),
 ("co2", "4008-8", "MMTCD", "انبعاثات ثاني أكسيد الكربون", "CO2 emissions",
  "مليون طن متري CO₂", "million metric tons CO₂", 2,
  "انبعاثات من حرق الوقود الأحفوري فقط، وليست كل مصادر الانبعاث.",
  "Emissions from burning fossil fuels only, not all emission sources."),
 ("oilcons_mtoe", "5-2", "MTOE", "استهلاك النفط والسوائل الأخرى (مكافئ نفط)", "Petroleum and other liquids consumption (oil equivalent)",
  "مليون طن مكافئ نفط", "million tonnes of oil equivalent", 2,
  "نفس سلسلة الاستهلاك لكن بوحدة موحّدة تستخدمها EIA لحساب حصص الوقود من إجمالي الطاقة.",
  "The same consumption series in the common unit EIA uses for fuel shares of total energy.", True),
 ("gascons_mtoe", "26-2", "MTOE", "استهلاك الغاز الطبيعي (مكافئ نفط)", "Dry natural gas consumption (oil equivalent)",
  "مليون طن مكافئ نفط", "million tonnes of oil equivalent", 2,
  "نفس سلسلة استهلاك الغاز بوحدة موحّدة، لحساب حصته من إجمالي الطاقة.",
  "The same gas consumption series in the common unit, for its share of total energy.", True),
 ("coalcons_mtoe", "7-2", "MTOE", "استهلاك الفحم (مكافئ نفط)", "Coal consumption (oil equivalent)",
  "مليون طن مكافئ نفط", "million tonnes of oil equivalent", 2,
  "نفس سلسلة استهلاك الفحم بوحدة موحّدة، لحساب حصته من إجمالي الطاقة.",
  "The same coal consumption series in the common unit, for its share of total energy.", True),
 ("co2oil", "4006-8", "MMTCD", "انبعاثات الكربون من النفط", "Petroleum and other liquids CO2 emissions",
  "مليون طن متري CO₂", "million metric tons CO₂", 2,
  "انبعاثات حرق النفط ومنتجاته فقط.",
  "Emissions from burning oil and its products only.", True),
 ("co2gas", "4010-8", "MMTCD", "انبعاثات الكربون من الغاز", "Consumed natural gas CO2 emissions",
  "مليون طن متري CO₂", "million metric tons CO₂", 2,
  "انبعاثات حرق الغاز الطبيعي فقط.",
  "Emissions from burning natural gas only.", True),
 ("co2coal", "4002-8", "MMTCD", "انبعاثات الكربون من الفحم والكوك", "Coal and coke CO2 emissions",
  "مليون طن متري CO₂", "million metric tons CO₂", 2,
  "انبعاثات حرق الفحم والكوك فقط.",
  "Emissions from burning coal and coke only.", True),
]


def load():
    if os.path.exists(BULK):
        return open(BULK, encoding="utf-8").read().splitlines()
    z = os.path.join(ROOT, "INTL.zip")
    with zipfile.ZipFile(z) as zf:
        with zf.open("INTL.txt") as f:
            return f.read().decode("utf-8").splitlines()


def main():
    want = {}
    hidden = set()
    for row in IND:
        key, pa, unit = row[0], row[1], row[2]
        if len(row) > 10 and row[10]:
            hidden.add(key)
        want[(pa, unit)] = key
    series = {}
    meta_rows = []
    last_updated = collections.Counter()
    total_records = 0
    countries = [c for c, _, _ in CT]
    for line in load():
        line = line.strip()
        if not line:
            continue
        total_records += 1
        r = json.loads(line)
        if "series_id" not in r or r.get("f") != "A":
            continue
        p = r["series_id"].split(".")[1].split("-")
        key = want.get((p[0] + "-" + p[1], p[3]))
        if not key:
            continue
        if r["geography"] not in countries:
            continue
        last_updated[r.get("last_updated", "")] += 1
        obj = series.setdefault(key, {}).setdefault(r["geography"], {})
        for y, v in r["data"]:
            if v in ("--", None, ""):
                continue
            try:
                fv = float(v)
            except (TypeError, ValueError):
                continue
            obj[int(y)] = round(fv, 4)
        meta_rows.append({"key": key, "country": r["geography"], "series_id": r["series_id"],
                          "name": r["name"], "units": r["units"], "start": r["start"], "end": r["end"]})

    snap = {"meta": {
        "app": "EIA Energy", "app_ar": "الطاقة في مصر والعالم", "app_en": "Egypt and the world: energy",
        "publisher_ar": "وكالة الطاقة الأمريكية — إدارة معلومات الطاقة (EIA)",
        "publisher_en": "U.S. Energy Information Administration (EIA)",
        "dataset_ar": "إحصاءات الطاقة الدولية (International Energy Statistics)",
        "dataset_en": "International Energy Statistics",
        "download": "https://www.eia.gov/opendata/bulk/INTL.zip",
        "download_note_ar": "ملف التحميل المجمّع الرسمي لكل سلاسل إحصاءات الطاقة الدولية (INTL.zip، داخله INTL.txt).",
        "download_note_en": "EIA's official bulk download of all International Energy Statistics series (INTL.zip, containing INTL.txt).",
        "portal": "https://www.eia.gov/international/data/",
        "licence": "Public domain — U.S. Government work (EIA Copyright & Reuse)",
        "licence_url": "https://www.eia.gov/about/copyrights_reuse.php",
        "licence_note_ar": "بيانات الحكومة الأمريكية ملك عام وغير محمية بحقوق نشر؛ EIA تطلب ذكر المصدر مع تاريخ النشر، وشعارها علامة تجارية مسجلة لا يجوز استخدامها.",
        "licence_note_en": "U.S. government data are in the public domain and not subject to copyright; EIA asks for an acknowledgment that includes the publication date, and its logo is a registered trademark that may not be used.",
        "dataset_version": "EIA bulk INTL.zip; series last_updated 2026-12-15T19:34:59-05:00; file dated 2026-12-18",
        "retrieved_utc": datetime.datetime.utcnow().strftime("%Y-%m-%dT%H:%M:%SZ"),
        "bulk_records": total_records,
        "countries": [{"code": c, "ar": a, "en": e} for c, a, e in CT],
        "indicators": []}, "series": series}

    for row in IND:
        key, pa, unit, ar, en, uar, uen, dec, nar, nen = row[:10]
        ser = series.get(key, {})
        yrs = [y for c in ser for y in ser[c]]
        snap["meta"]["indicators"].append({
            "code": key, "eia": pa, "unit": unit, "ar": ar, "en": en, "unit_ar": uar, "unit_en": uen,
            "dec": dec, "note_ar": nar, "note_en": nen,
            "y0": min(yrs) if yrs else None, "y1": max(yrs) if yrs else None,
            "hidden": key in hidden,
            "eia_name": next((m["name"] for m in meta_rows if m["key"] == key), ""),
            "series_id_example": next((m["series_id"] for m in meta_rows if m["key"] == key), "")})
    snap["meta"]["year_min"] = min(i["y0"] for i in snap["meta"]["indicators"])
    snap["meta"]["year_max"] = max(i["y1"] for i in snap["meta"]["indicators"])
    os.makedirs(os.path.join(ROOT, "data"), exist_ok=True)
    out = os.path.join(ROOT, "data", "snapshot.json")
    json.dump(snap, open(out, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))

    csvp = os.path.join(ROOT, "data", "raw-extract.csv")
    with open(csvp, "w", encoding="utf-8") as f:
        f.write("indicator_key,country,year,value,series_id\n")
        for m in meta_rows:
            key, cty = m["key"], m["country"]
            for y in sorted(series[key][cty]):
                f.write("%s,%s,%d,%s,%s\n" % (key, cty, y, series[key][cty][y], m["series_id"]))

    for i in snap["meta"]["indicators"]:
        n = sum(len(series[i["code"]].get(c, {})) for c, _, _ in CT)
        print("%-11s %-7s %s-%s values=%d" % (i["code"], i["eia"], i["y0"], i["y1"], n))
    print("snapshot bytes:", os.path.getsize(out), "raw extract bytes:", os.path.getsize(csvp))
    print("series records read:", total_records, "last_updated:", last_updated.most_common(2))


if __name__ == "__main__":
    main()
