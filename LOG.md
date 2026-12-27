# Project log — EIA International Energy Statistics app (Open Data)

**Date:** 26 December 2026
**Requested by:** Mohamed, via Instinct (Open Data project, one source per folder; this is the EIA source, matching the WHO pilot's shape).
**Delivered:** `EIA-Energy.html` + source zip + README (AR/EN) + this log + CODE-GUIDE, in its own folder inside the «Open Data» Drive folder.

## 1. Source check (before building)
- Portal: `https://www.eia.gov/international/data/` — EIA's page lists the International Energy Statistics datasets as CSV downloads, last updated 18 December 2026.
- The portal pages and `api.eia.gov` refuse automated requests (403 from the edge), so the **official bulk download** was used: `https://www.eia.gov/opendata/bulk/INTL.zip` (16.7 MB, dated 2026-12-18), containing `INTL.txt`: 82,579 JSON records, 82,023 of them time series, 230 geographies, 374 geosets, 182 categories.
- The bulk file is the same data as the portal datasets (product/activity/country/unit series), so no substitute source was used and nothing was scraped from a third party.
- Licence checked at `https://www.eia.gov/about/copyrights_reuse.php`: U.S. government publications are public domain; EIA asks for an acknowledgment including the publication date; the EIA logo is a registered trademark and may not be used; third-party photographs are separately licensed. No commercial-use restriction is stated. This is what the app prints.

## 2. What the source actually covers (and what it does not)
- Covered: production, consumption, imports, exports, stocks (OECD only), electricity generation and capacity by fuel, total energy, CO2 emissions by fuel, and **coal reserves**.
- **Not covered: prices.** The international datasets carry no price series at all; prices live in EIA's U.S. and spot-price datasets, which are a different source. The app states this on the sources screen and offers no price analysis.
- **Not covered: oil and gas proved reserves.** Only coal reserves exist in this file. No oil or gas reserve figure appears anywhere in the app.
- The dataset description on the portal says explicitly that these are estimated series compiled from government and third-party commercial sources and "should not be regarded generally as official U.S. government statistics". The app repeats that in its limits.

## 3. Indicator set (28 visible + 7 hidden support series)
Oil and liquids: total liquids production (53-1), total liquids consumption (5-2), crude incl. lease condensate (57-1), gas plant liquids (58-1), gasoline (62-2), distillate (65-2), residual fuel oil (66-2), LPG (67-2).
Gas: production (26-1), consumption (26-2), imports (26-3), exports (26-4).
Coal: production (7-1), consumption (7-2), reserves (7-6).
Power: net generation (2-12), net consumption (2-2), installed capacity (2-7), generation from gas (31-12), oil (32-12), coal (30-12), hydro (33-12), all renewables (29-12), solar (116-12), wind (37-12).
Energy and emissions: total energy production (44-1), total consumption (44-2), CO2 from fossil fuels (4008-8).
Hidden support series used only inside analyses: refined products consumption (54-2, see §4), oil/gas/coal consumption in MTOE (5-2, 26-2, 7-2), CO2 by fuel (4006-8, 4010-8, 4002-8).
Countries: Egypt plus Saudi Arabia, Morocco, Jordan, Türkiye, South Africa (the pilots' peer set) and the neighbours Libya, Sudan, Israel, Palestine, Algeria, Tunisia.

## 4. A real data error caught before delivery
The first extraction stored "refined petroleum products consumption" (54-2) as a separate indicator from "petroleum and other liquids consumption" (5-2). A check across all twelve countries and all years found the two series **identical to the last decimal** (largest difference 0.000000 over 535 country-year pairs). Presenting both would have let a reader add the same number twice, and would have mislabelled the total as a component. Fix: 54-2 is stored but hidden from the indicator pickers, and analysis 12 reports the check with its numbers.

Two smaller data issues:
- The file uses `NA` as an undocumented missing marker alongside `--`. The build skips both (treated as gaps) and `verify.py` does the same; without this, a string would have entered the value set.
- Coal reserves step rather than move annually (Egypt 17.6 → 200.6 million short tons in 2014; South Africa 34,722 → 10,905 in 2018). This is an accounting revision, not a measurement; analysis 39 quantifies the steps and the app warns against reading them as annual change.

## 5. Build
- Single self-contained HTML (~646 KB): shell + engine + 57 analyses + snapshot embedded as JSON.
- Reused the visual language already approved for the WHO pilot (same CSS system, same card/analysis/explanation patterns), so the Open Data projects read side by side.
- Bilingual AR/EN with a configurable default language (localStorage), full RTL.
- Every screen, chart, table, control, indicator and analysis carries a collapsed «شرح مبسط» / “Plain explanation”.
- Missing years are gaps in both the line chart and the table, and each screen lists them by name.
- Simulation is compound arithmetic with the formula printed, the rate defaulting to the last ten years' growth, labelled a projection everywhere; the reverse calculation gives the rate a target needs.
- CSV export on every screen; the full snapshot exports from the sources screen.
- Built-in self-test (`?selftest=1`): walks all six screens in both languages, opens every explanation, exercises every control, reports errors.

## 6. Checks performed
1. **Self-test in headless Chrome:** 0 JS errors; 6 screens × 2 languages; 57 analyses rendered; 57 explanation blocks per language; 4 charts; 32 tables.
2. **Independent figure check:** 30 figures across 23 indicators, each re-read from the raw `INTL.txt` with separate parsing code, compared with the stored snapshot, then compared with the number the rendered page prints in the series table. **30/30 match** (`data/verification.json`).
3. **Visual check:** 12 screenshots (6 screens × AR/EN) inspected for layout, RTL, charts, tables and text overflow. Fixed after inspection: the gas-balance sentence on the overview (it read like a near-zero balance instead of the production-consumption gap), and the balancing row in the production-split analysis (now labelled as a balancing item that can be negative).
4. **Text check:** every figure in every analysis is computed at render time from the snapshot; conclusions interpolate those computed values, so no conclusion can drift from the data. No causal claim is made anywhere; each correlation analysis states what it does and does not show.

## 7. Known limits (stated in the app too)
- EIA's international series are estimates compiled from other sources, not official U.S. statistics.
- No prices, no oil or gas reserves, no population and no GDP in this dataset: hence no price analysis and no per-person or per-GDP figure.
- Fuel-specific generation starts in 2000 for most countries in this file (1980 for Israel).
- Total energy series end in 2024; most others end in 2025; Palestine starts in 1997.
- The gas balance leaves a small residual (stock changes and liquefaction losses), quantified in analysis 23 rather than hidden.
- CO2 covers fossil-fuel combustion only, not agriculture or land-use change.

## 8. Files
`EIA-Energy.html`, `README.md`, `LOG.md`, `CODE-GUIDE.md`, `screenshots/` (12 PNG), `build/` (shell, js parts, ana files, build.py), `build_snapshot.py`, `data/snapshot.json`, `data/raw-extract.csv`, `data/verification.json`, `verify.py`, and the source zip.

## 9. Next
- Mohamed to open the file and confirm the shape matches the pilots for the remaining sources.

---

## 10. Upgrade, 26 December 2026 (evening) — 104 analyses, three simulation types, re-verified

**Asked:** raise this project to the standard now set for the whole Open Data set: at least 100 numbered analyses with computed figures, formula with real numbers, assumption and a conclusion drawn from the data; more simulations wherever the data supports them, each printing its formula, separating measured from projected, and offering a reverse calculation; then re-verify independently (25+ figures recomputed and matched against what the rendered page prints in a real browser), run the self-test across every screen, control and analysis in both languages with zero JS errors, review real screenshots, and update README, LOG and CODE-GUIDE.

### What was added
- **47 new analyses (58–104) in six new sections**, existing 1–57 unchanged and still numbered the same:
  - 7. Trade and import dependence (58–65)
  - 8. Intensity and efficiency (66–73)
  - 9. The generation mix (74–81)
  - 10. Ranking across countries (82–89)
  - 11. Series quality and gaps (90–96)
  - 12. Scenarios and reverse calculations (97–104)
- **Two new simulation types** beside the existing one-indicator projection: a **share** (numerator over denominator, each growing at its own rate, with the rate that reaches a target share) and a **crossing** (two indicators, the crossing year in the data and in the projection, and the rate that crosses by a target year). Each prints its formula, marks the base year measured and the rest projected, and exports CSV.
- **New shared helpers** (`build/js/01b-helpers.js`): component sums, shares, Herfindahl, capacity factor, largest year-on-year jump, first-year searches, net trade, projection and its inverse.
- **Self-test rewritten** to set every control to every value it offers, click every button, and open and link every analysis, in both languages.
- **`verify.py` extended** with a third stage: it recomputes analysis figures from the raw values with its own arithmetic and compares them with what the rendered analysis prints.

### What the new analyses found in the data
- **Egypt's gas trade flipped**: net +18.32 bcm in 2009 to −19.54 bcm in 2025, crossing zero in 2015; imports are now 33.7% of consumption (58, 59).
- **The oil gap is 221.2 kb/d, 26.7% of consumption** (first deficit year 2005), and the first year consumption exceeded production is named (61).
- **In one unit**, Egypt's oil gap is 11.3 MTOE and its imported-gas gap 18.2 MTOE, about 27% of total energy consumption (65, 104).
- **Electricity losses and own use are 47.0 TWh, 20.7% of generation** in 2025, up from 13.1% in 1980 (68).
- **The capacity factor fell from 66.1% (2010) to 41.0% (2025)**: capacity grew 5.7% a year while generation grew 2.4% (69).
- **Egypt emits 1.06 kg CO2 per kWh**, below the group median of 1.29; Palestine's 7.29 is an artefact of imported electricity, and the analysis says so (67).
- **Türkiye's renewables passed coal in 2019** (43.5% against 32.8% in 2025); Saudi Arabia burns oil for 40.2% of its generation (187.8 TWh) (77, 79).
- **South African coal reserves last 46 years** at the current output rate, i.e. exhaustion around 2071 (87, 102).
- **Data properties now quantified**: 43 country-year gaps; 256 of 535 gas pairs where production equals consumption exactly (Saudi Arabia, Sudan, Palestine in every year); 17 country-years where imports exceed consumption; Egypt's 1990 total liquids 41.7 kb/d below crude plus plant liquids; the heavy fuel oil series breaking from 231.5 to 24.9 and back to 132.2 kb/d (90–96).
- **The gap between the fuel parts and the published generation total** is largest in South Africa (+8.7 TWh, 3.8%) (81).

### Checks performed
1. **Independent figure check, `verify.py`:** 30 series figures and 38 analysis figures recomputed from the raw file, then compared with what the rendered page prints in headless Chrome. **68/68 match**; 26 of the analysis figures come from the new analyses.
2. **Self-test in headless Chrome:** 0 JS errors; 1,837 steps; every control set to every value (551 interactions in Arabic, 620 in English); 121 button clicks per language; 104 analyses rendered with 438 figures, 104 formulas and 104 conclusions in each language; every analysis link copied.
3. **Visual check:** 16 screenshots (6 screens plus the two new simulation types, Arabic and English) reviewed after the build. Fixed after inspection: the crossing simulation reported only the projected crossing, so it now also reports the crossings already visible in the published years (2005, 2018, 2021 for Egypt's oil production against consumption).
4. **Two defects found and fixed during the upgrade:** analysis 97 first projected net gas imports from 2019, a year when Egypt was still a net exporter, so it was rebuilt around the import share of consumption; analysis 104 divided by a negative share (2010, when Egypt exported energy), so it now starts from the first year with a positive share and says why.

### Limits that remain
- No prices, no oil or gas reserves, no population and no GDP in this dataset: hence no price analysis and no per-person or per-GDP figure anywhere.
- The scenarios are arithmetic on published values, labelled as such, and are not EIA projections.
- Correlations are reported with their coefficients and with what they do not show; none is treated as a cause.
