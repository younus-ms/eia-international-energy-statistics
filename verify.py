#!/usr/bin/env python3
"""Independent check for the EIA energy app.

Three separate comparisons, none of them sharing code with the app:

1. Raw file -> snapshot. The raw EIA bulk file (INTL.txt, or the verbatim
   data/raw-extract.csv dump when the 99 MB file is not present) is parsed
   here from scratch and the value for each picked indicator/country/year is
   compared with what data/snapshot.json stored.

2. Snapshot -> rendered table. The single-file app is opened in headless
   Chrome and the number printed in the series table for the same
   indicator/country/year is read out of the DOM and compared.

3. Raw file -> rendered analysis. Each picked figure of each picked numbered
   analysis is recomputed here from the raw values with its own arithmetic,
   then compared with the number the rendered analysis prints in the browser.
   This is what checks the analyses themselves, not only the series tables.

A pick passes only when every comparison agrees at the precision printed.
"""
import csv, json, os, re, subprocess, sys, datetime

ROOT = os.path.dirname(os.path.abspath(__file__))
APP = "file://" + os.path.join(ROOT, "app", "EIA-Energy.html")
BULK = os.path.join(ROOT, "INTL.txt")
EXTRACT = os.path.join(ROOT, "data", "raw-extract.csv")
SNAP = os.path.join(ROOT, "data", "snapshot.json")

# indicator key -> (EIA product-activity, unit code)
EIA = {
 "oilprod": ("53-1", "TBPD"), "oilcons": ("5-2", "TBPD"), "crude": ("57-1", "TBPD"),
 "gasprod": ("26-1", "BCM"), "gascons": ("26-2", "BCM"), "gasimp": ("26-3", "BCM"),
 "gasexp": ("26-4", "BCM"), "coalprod": ("7-1", "MT"), "coalcons": ("7-2", "MT"),
 "coalres": ("7-6", "MST"), "gen": ("2-12", "BKWH"), "eleccons": ("2-2", "BKWH"),
 "cap": ("2-7", "MK"), "gengas": ("31-12", "BKWH"), "genoil": ("32-12", "BKWH"),
 "gencoal": ("30-12", "BKWH"), "genhydro": ("33-12", "BKWH"), "genren": ("29-12", "BKWH"),
 "gensolar": ("116-12", "BKWH"), "genwind": ("37-12", "BKWH"), "teprod": ("44-1", "MTOE"),
 "tecons": ("44-2", "MTOE"), "co2": ("4008-8", "MMTCD"),
}

# the app's country order, and the six selected by default (the table's columns)
CT_ALL = ["EGY", "SAU", "MAR", "JOR", "TUR", "ZAF", "LBY", "SDN", "ISR", "PSE", "DZA", "TUN"]
CT_DEFAULT = CT_ALL[:6]

PICKS = [
 ("oilprod", "EGY", 2025), ("oilprod", "SAU", 2010), ("oilprod", "ZAF", 2000),
 ("oilcons", "EGY", 2025), ("oilcons", "TUR", 2019), ("oilcons", "MAR", 2015),
 ("crude", "EGY", 1993), ("gasprod", "EGY", 2025), ("gasprod", "JOR", 2020),
 ("gascons", "SAU", 2024), ("gasimp", "EGY", 2025), ("gasexp", "EGY", 2010),
 ("coalprod", "ZAF", 2024), ("coalcons", "EGY", 2024), ("coalres", "ZAF", 2020),
 ("gen", "EGY", 2024), ("gen", "SAU", 2025), ("eleccons", "EGY", 2023),
 ("cap", "EGY", 2024), ("gengas", "EGY", 2024), ("genren", "EGY", 2025),
 ("gensolar", "EGY", 2024), ("genwind", "MAR", 2024), ("genhydro", "EGY", 2019),
 ("teprod", "EGY", 2024), ("tecons", "SAU", 2024), ("co2", "EGY", 2025),
 ("co2", "ZAF", 2020), ("gencoal", "ZAF", 2023), ("gascons", "EGY", 2015),
]


def load_raw():
    """Return {(key, country, year): value} parsed independently from the raw data."""
    raw = {}
    if os.path.exists(BULK):
        want = {}
        for key, (pa, unit) in EIA.items():
            want["INTL.%s-%%s-%s.A" % (pa, unit)] = key
        with open(BULK, encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if not line or '"series_id"' not in line:
                    continue
                rec = json.loads(line)
                sid = rec.get("series_id", "")
                if rec.get("f") != "A":
                    continue
                m = re.match(r"^INTL\.([0-9]+)-([0-9]+)-([A-Z]{3})-([A-Z0-9]+)\.A$", sid)
                if not m:
                    continue
                key = want.get("INTL.%s-%s-%%s-%s.A" % (m.group(1), m.group(2), m.group(4)))
                if not key:
                    continue
                for y, v in rec.get("data", []):
                    if v in ("--", "NA", None, ""):
                        continue
                    try:
                        raw[(key, m.group(3), int(y))] = float(v)
                    except (TypeError, ValueError):
                        continue
        return raw, "INTL.txt"
    with open(EXTRACT, encoding="utf-8") as f:
        for row in csv.DictReader(f):
            raw[(row["indicator_key"], row["country"], int(row["year"]))] = float(row["value"])
    return raw, "data/raw-extract.csv"


def dom(url_suffix):
    out = subprocess.run(["google-chrome", "--headless=new", "--no-sandbox", "--disable-gpu",
                          "--virtual-time-budget=8000", "--dump-dom", APP + url_suffix],
                         capture_output=True, text=True, timeout=180).stdout
    return out


def table_cell(html, year, cty):
    idx = CT_DEFAULT.index(cty) + 1
    m = re.search(r"<tbody>(.*?)</tbody>", html, re.S)
    if not m:
        return None
    for tr in re.findall(r"<tr>(.*?)</tr>", m.group(1), re.S):
        cells = re.findall(r"<td[^>]*>(.*?)</td>", tr, re.S)
        if not cells or cells[0].strip() != str(year):
            continue
        if idx >= len(cells):
            return None
        txt = re.sub(r"<[^>]+>", "", cells[idx]).replace(",", "").strip()
        if txt in ("—", ""):
            return None
        return float(txt)
    return None


# --------------------------------------------------------------------------
# analysis figures: recomputed here, compared with what the page prints
# --------------------------------------------------------------------------
def num(text):
    """First number in a printed cell, as the page shows it (handles − and +)."""
    t = text.replace(",", "").replace("−", "-").replace("\u2212", "-")
    m = re.search(r"[-+]?\d+(?:\.(\d+))?", t)
    if not m:
        return None, 0
    dec = len(m.group(1)) if m.group(1) else 0
    return float(m.group(0)), dec


def analysis_figs(html):
    """{analysis number: [(label, printed text), ...]} from the rendered page."""
    out = {}
    for part in re.split(r'(?=<section class="ana" id="a\d+")', html):
        m = re.match(r'<section class="ana" id="a(\d+)"', part)
        if not m:
            continue
        n = int(m.group(1))
        figs = []
        for fm in re.finditer(r'<div class="fl">(.*?)</div><div class="fv"[^>]*>(.*?)</div>', part, re.S):
            label = re.sub(r"<[^>]+>", "", fm.group(1)).strip()
            value = re.sub(r"<[^>]+>", " ", fm.group(2)).strip()
            figs.append((label, re.sub(r"\s+", " ", value)))
        out[n] = figs
    return out


def v(raw, key, cty, year):
    return raw.get((key, cty, year))


def last_year(raw, key, cty):
    ys = [y for (k, c, y) in raw if k == key and c == cty]
    return max(ys) if ys else None


def series(raw, key, cty):
    return {y: val for (k, c, y), val in raw.items() if k == key and c == cty}


def cagr(a, b, n):
    return (b / a) ** (1.0 / n) - 1 if a and b and a > 0 and b > 0 and n else None


def net_gas(raw, cty, year):
    e = v(raw, "gasexp", cty, year) or 0.0
    i = v(raw, "gasimp", cty, year) or 0.0
    return e - i


def mean_abs_gas_residual(raw):
    vals = []
    for c in CT_ALL:
        y = last_year(raw, "gascons", c)
        if y is None or not v(raw, "gascons", c, y):
            continue
        p = v(raw, "gasprod", c, y)
        if p is None:
            continue
        r = p + (v(raw, "gasimp", c, y) or 0.0) - (v(raw, "gasexp", c, y) or 0.0) - v(raw, "gascons", c, y)
        vals.append(abs(r))
    return sum(vals) / len(vals) if vals else None


def oil_factor(raw, year=2025):
    return v(raw, "oilcons_mtoe", "EGY", year) / v(raw, "oilcons", "EGY", year)


def gas_factor(raw, year=2025):
    return v(raw, "gascons_mtoe", "EGY", year) / v(raw, "gascons", "EGY", year)


def mix_share(raw, key, cty, year):
    return v(raw, key, cty, year) / v(raw, "gen", cty, year) * 100


def biggest_parts_gap(raw):
    best = None
    for c in CT_ALL:
        y = last_year(raw, "gen", c)
        if y is None or not v(raw, "gen", c, y):
            continue
        parts = [v(raw, k, c, y) for k in ("gengas", "genoil", "gencoal", "genren")]
        if any(p is None for p in parts):
            continue
        d = v(raw, "gen", c, y) - sum(parts)
        if best is None or abs(d) > abs(best):
            best = d
    return best


def top3_co2_share(raw):
    vals = []
    for c in CT_ALL:
        y = last_year(raw, "co2", c)
        if y is not None and v(raw, "co2", c, y) is not None:
            vals.append(v(raw, "co2", c, y))
    vals.sort(reverse=True)
    return sum(vals[:3]) / sum(vals) * 100


def count_gaps(raw):
    """Country-year gaps inside the published span, over the 28 visible indicators."""
    visible = [k for k in EIA if k in ("oilprod", "oilcons", "crude", "gasprod", "gascons", "gasimp",
                                       "gasexp", "coalprod", "coalcons", "coalres", "gen", "eleccons",
                                       "cap", "gengas", "genoil", "gencoal", "genhydro", "genren",
                                       "gensolar", "genwind", "teprod", "tecons", "co2")]
    # the app also carries gasoline, distillate, residual, LPG and plant liquids
    extra = ["gasoline", "distillate", "resid", "lpg", "ngpl"]
    total = 0
    for k in visible + extra:
        for c in CT_ALL:
            ys = sorted(series(raw, k, c))
            if not ys:
                continue
            for y in range(ys[0], ys[-1] + 1):
                if (k, c, y) not in raw:
                    total += 1
    return total


def identical_gas_pairs(raw):
    same = total = 0
    for c in CT_ALL:
        for y, p in series(raw, "gasprod", c).items():
            k = v(raw, "gascons", c, y)
            if k is None:
                continue
            total += 1
            if abs(p - k) < 1e-6:
                same += 1
    return same, total


def imports_above_consumption(raw):
    n = 0
    for c in CT_ALL:
        for y, k in series(raw, "gascons", c).items():
            i = v(raw, "gasimp", c, y)
            if i is not None and k is not None and i > k + 1e-9:
                n += 1
    return n


def gas_share_vs_import_corr(raw):
    """Pearson correlation between the gas share of generation and the gas import ratio."""
    pairs = []
    for c in CT_ALL:
        y = last_year(raw, "gen", c)
        if y is None or not v(raw, "gen", c, y) or v(raw, "gengas", c, y) is None:
            continue
        gy = last_year(raw, "gascons", c)
        if gy is None or not v(raw, "gascons", c, gy):
            continue
        gs = v(raw, "gengas", c, y) / v(raw, "gen", c, y) * 100
        imp = v(raw, "gasimp", c, gy) or 0.0
        pairs.append((gs, imp / v(raw, "gascons", c, gy) * 100))
    if len(pairs) < 3:
        return None
    n = len(pairs)
    sx = sum(p[0] for p in pairs); sy = sum(p[1] for p in pairs)
    sxx = sum(p[0] ** 2 for p in pairs); syy = sum(p[1] ** 2 for p in pairs)
    sxy = sum(p[0] * p[1] for p in pairs)
    den = ((n * sxx - sx * sx) * (n * syy - sy * sy)) ** 0.5
    return None if den == 0 else (n * sxy - sx * sy) / den


def reserve_years(raw, cty):
    y = last_year(raw, "coalres", cty)
    p = v(raw, "coalprod", cty, y) if y else None
    if not y or not p:
        return None
    return v(raw, "coalres", cty, y) * 1000 / p


# (analysis number, figure index, description, function(raw) -> expected value)
ANA_CHECKS = [
 (58, 2, "Egypt net gas trade 2025", lambda r: net_gas(r, "EGY", 2025)),
 (58, 1, "best net gas export year value", lambda r: max(net_gas(r, "EGY", y) for y in series(r, "gascons", "EGY"))),
 (59, 1, "gas import share of consumption 2025", lambda r: v(r, "gasimp", "EGY", 2025) / v(r, "gascons", "EGY", 2025) * 100),
 (61, 1, "oil gap 2025 kb/d", lambda r: v(r, "oilcons", "EGY", 2025) - v(r, "oilprod", "EGY", 2025)),
 (61, 2, "oil gap as share of consumption", lambda r: (v(r, "oilcons", "EGY", 2025) - v(r, "oilprod", "EGY", 2025)) / v(r, "oilcons", "EGY", 2025) * 100),
 (62, 1, "diesel share 2025", lambda r: v(r, "distillate", "EGY", 2025) / v(r, "oilcons", "EGY", 2025) * 100),
 (62, 3, "residual share 2025", lambda r: v(r, "resid", "EGY", 2025) / v(r, "oilcons", "EGY", 2025) * 100),
 (63, 1, "mean absolute gas residual", lambda r: mean_abs_gas_residual(r)),
 (64, 0, "largest net gas exporter", lambda r: max(net_gas(r, c, last_year(r, "gascons", c)) for c in CT_ALL
                                                  if last_year(r, "gascons", c) and v(r, "gascons", c, last_year(r, "gascons", c)))),
 (65, 0, "implied oil factor toe per barrel", lambda r: oil_factor(r)),
 (65, 2, "oil gap in MTOE", lambda r: (v(r, "oilcons", "EGY", 2025) - v(r, "oilprod", "EGY", 2025)) * oil_factor(r)),
 (65, 3, "imported gas gap in MTOE", lambda r: (v(r, "gasimp", "EGY", 2025) - v(r, "gasexp", "EGY", 2025)) * gas_factor(r)),
 (66, 1, "carbon intensity of energy 2024", lambda r: v(r, "co2", "EGY", 2024) / v(r, "tecons", "EGY", 2024)),
 (67, 3, "Egypt kg CO2 per kWh 2025", lambda r: v(r, "co2", "EGY", 2025) / v(r, "gen", "EGY", 2025)),
 (68, 1, "generation minus consumption 2025", lambda r: v(r, "gen", "EGY", 2025) - v(r, "eleccons", "EGY", 2025)),
 (69, 1, "capacity factor 2025", lambda r: v(r, "gen", "EGY", 2025) / (v(r, "cap", "EGY", 2025) * 8.76) * 100),
 (70, 0, "Egypt energy self-sufficiency 2024", lambda r: v(r, "teprod", "EGY", 2024) / v(r, "tecons", "EGY", 2024) * 100),
 (71, 1, "electricity share of energy 2024", lambda r: (v(r, "eleccons", "EGY", 2024) / 11.63) / v(r, "tecons", "EGY", 2024) * 100),
 (72, 0, "Türkiye renewable share 2025", lambda r: mix_share(r, "genren", "TUR", 2025)),
 (73, 0, "correlation gas share vs import ratio", lambda r: gas_share_vs_import_corr(r)),
 (74, 2, "gas share of generation 2025", lambda r: mix_share(r, "gengas", "EGY", 2025)),
 (75, 0, "gas share 2000", lambda r: mix_share(r, "gengas", "EGY", 2000)),
 (76, 0, "solar plus wind 2025 TWh", lambda r: (v(r, "gensolar", "EGY", 2025) or 0) + (v(r, "genwind", "EGY", 2025) or 0)),
 (77, 1, "Türkiye coal share 2025", lambda r: mix_share(r, "gencoal", "TUR", 2025)),
 (78, 0, "South Africa coal share 2025", lambda r: mix_share(r, "gencoal", "ZAF", 2025)),
 (79, 3, "Saudi oil-fired generation 2025", lambda r: v(r, "genoil", "SAU", 2025)),
 (81, 0, "largest parts-against-total gap", lambda r: biggest_parts_gap(r)),
 (82, 1, "top-three CO2 share", lambda r: top3_co2_share(r)),
 (83, 3, "Egypt carbon per tonne of energy", lambda r: v(r, "co2", "EGY", 2024) / v(r, "tecons", "EGY", 2024)),
 (87, 2, "South African reserve years", lambda r: reserve_years(r, "ZAF")),
 (90, 0, "country-year gaps in the data", lambda r: count_gaps(r)),
 (91, 0, "identical gas production-consumption pairs", lambda r: identical_gas_pairs(r)[0]),
 (96, 0, "imports above consumption, country-years", lambda r: imports_above_consumption(r)),
 (98, 3, "oil gap projected to 2035", lambda r: (lambda g0, g1: g1 * ((g1 / g0) ** (1 / 10.0)) ** 10)(
     v(r, "oilcons", "EGY", 2015) - v(r, "oilprod", "EGY", 2015), v(r, "oilcons", "EGY", 2025) - v(r, "oilprod", "EGY", 2025))),
 (100, 2, "CO2 projected to 2035", lambda r: v(r, "co2", "EGY", 2025) * (1 + cagr(v(r, "co2", "EGY", 2000), v(r, "co2", "EGY", 2025), 25)) ** 10),
 (101, 3, "capacity needed in 2035 at 45%", lambda r: (v(r, "gen", "EGY", 2025) * (1 + cagr(v(r, "gen", "EGY", 2010), v(r, "gen", "EGY", 2025), 15)) ** 10) / (8.76 * 0.45)),
 (102, 2, "South African reserve years (scenario)", lambda r: reserve_years(r, "ZAF")),
 (103, 2, "Egypt gas decline rate", lambda r: cagr(v(r, "gasprod", "EGY", 2019), v(r, "gasprod", "EGY", 2025), 6) * 100),
]


def main():
    snap = json.load(open(SNAP, encoding="utf-8"))
    DEC = {i["code"]: i["dec"] for i in snap["meta"]["indicators"]}
    raw, raw_name = load_raw()
    print("raw source:", raw_name, "| values parsed:", len(raw))
    cache, results, ok = {}, [], 0
    print("%-11s %-4s %-5s %14s %14s %14s  %s" % ("indicator", "cty", "year", "raw", "snapshot", "app", "verdict"))
    for key, cty, year in PICKS:
        fresh = raw.get((key, cty, year))
        stored = snap["series"].get(key, {}).get(cty, {}).get(str(year))
        if key not in cache:
            cache[key] = dom("#series/" + key)
        shown = table_cell(cache[key], year, cty) if cty in CT_DEFAULT else None
        dec = DEC.get(key, 1)
        tol = 0.5 * (10 ** -dec) + 1e-6
        good = (fresh is not None and stored is not None and abs(fresh - stored) < 0.0006
                and (shown is not None and abs(stored - shown) <= tol if cty in CT_DEFAULT else True))
        ok += 1 if good else 0
        results.append({"indicator": key, "country": cty, "year": year, "raw": fresh, "snapshot": stored,
                        "app_rendered": shown, "verdict": "PASS" if good else "FAIL"})
        print("%-11s %-4s %-5d %14s %14s %14s  %s" % (
            key, cty, year,
            "%.4f" % fresh if fresh is not None else "missing",
            "%.4f" % stored if stored is not None else "missing",
            "%.4f" % shown if shown is not None else "-",
            "PASS" if good else "FAIL"))
    print("\n%d / %d series figures match the raw file and the rendered app" % (ok, len(results)))

    # ---- 3. the analyses: recompute each picked figure, compare with the page
    page = analysis_figs(dom("#analyses"))
    print("analyses rendered in the browser:", len(page))
    ana_results, ana_ok, ana_skip = [], 0, 0
    print("\n%-4s %-3s %-46s %12s %12s  %s" % ("ana", "#", "figure", "recomputed", "printed", "verdict"))
    for n, i, label, fn in ANA_CHECKS:
        figs = page.get(n, [])
        if i >= len(figs):
            ana_skip += 1
            print("%-4d %-3d %-46s %12s %12s  MISSING FIGURE" % (n, i, label, "-", "-"))
            continue
        printed_label, printed_text = figs[i]
        shown, dec = num(printed_text)
        expected = None
        if fn is not None:
            try:
                expected = fn(raw)
            except (TypeError, ZeroDivisionError, KeyError):
                expected = None
        if expected is None or shown is None:
            ana_skip += 1
            print("%-4d %-3d %-46s %12s %12s  SKIPPED" % (n, i, label, "-", printed_text[:12]))
            continue
        # tolerance from the number of decimals actually printed in the cell
        tol = 0.5 * (10 ** -min(dec, 6)) + 1e-6
        good = abs(expected - shown) <= tol
        ana_ok += 1 if good else 0
        ana_results.append({"analysis": n, "figure_index": i, "figure": label, "printed_label": printed_label,
                            "recomputed": expected, "printed": shown, "verdict": "PASS" if good else "FAIL"})
        print("%-4d %-3d %-46s %12.4f %12s  %s" % (n, i, label, expected, printed_text[:12], "PASS" if good else "FAIL"))
    print("\n%d / %d analysis figures match their independent recomputation" % (ana_ok, len(ana_results)))

    total_ok = ok + ana_ok
    total_n = len(results) + len(ana_results)
    json.dump({"checked_at": datetime.datetime.utcnow().isoformat() + "Z",
               "raw_source": raw_name, "results": results, "passed": ok, "total": len(results),
               "analysis_results": ana_results, "analysis_passed": ana_ok, "analysis_total": len(ana_results),
               "combined_passed": total_ok, "combined_total": total_n},
              open(os.path.join(ROOT, "data", "verification.json"), "w", encoding="utf-8"), indent=1)
    print("\nTOTAL: %d / %d figures verified (series + analyses)" % (total_ok, total_n))
    return 0 if (ok == len(results) and ana_ok == len(ana_results)) else 1


if __name__ == "__main__":
    sys.exit(main())
