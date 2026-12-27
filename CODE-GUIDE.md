# Code guide — EIA energy app

The deliverable is one HTML file. It is generated; nothing is edited inside `EIA-Energy.html` by hand.

## Pieces

| Path | What it is |
|---|---|
| `build/shell.html` | Page skeleton, all CSS, the language switch, the tab bar, the footer, and two placeholders: `/*__DATA__*/` (snapshot JSON) and `/*__APPJS__*/` (all scripts). |
| `build/js/01-data.js` | Opens the IIFE, parses the embedded snapshot, then: language (`t`, `cname`, `iname`), number formatting (`fmt`, `sgn`, `pct`), series access (`val`, `latest`, `earliest`, `coverage`, `chg`, `grow`, `rankAt`, `ratio`), statistics (`pearson`, `median`, `mean`), and the HTML fragments used by screens and analyses (`figs`, `formula`, `note`, `concl`, `cap`, `tbl`, `csvDownload`). |
| `build/js/01b-helpers.js` | Helpers added with the extended analysis set: `sumOf`, `sharePct`, `hhiOf`, `capFactor`, `jumpOf`, `firstYear`, `netOf`, `prj`, `revRate`, `yrsTo`, `dirWord`. All read the snapshot; none invents a value. |
| `build/js/02a-explain.js` | `EX`: the plain explanation for every screen, chart, table and control — including the three simulation types and their two charts. Four fields each: `what`, `ana`, `where`, `why`, as `[arabic, english]` pairs. |
| `build/js/02b-index-oilgas.js` | `INDEX` entries for the oil and gas indicators (same four fields). |
| `build/js/02c-index-power.js` | `INDEX` entries for coal, power, energy and emissions indicators. |
| `build/js/03-charts.js` | `svgLine` and `svgBars` (hand-written SVG, no libraries), `legend`, `explainHtml`, tabs, `state` (including the simulation state), hash routing, header/footer rendering. |
| `build/js/04-screens.js` | `viewOverview`, `viewSeries`, `viewCompare`, and `viewSimLevel` (the one-indicator simulation), plus `histRate`/`project` used by every simulation and by the scenario analyses. |
| `build/js/04b-sim.js` | `viewSimulate` (the mode selector) plus `viewSimShare` and `viewSimCross`, with `simBaseYear`, `simYears`, `simModeCard` and the shared pickers. Each type prints its formula, marks the base year measured, and offers a reverse calculation. |
| `build/js/05-shell.js` | `sec()`/`ana()` registry, the analyses screen and its filter, the sources screen, the CSV builders (all three simulation types), the event wiring, `boot()` and `selfTest()`. Contains the `/*__ANALYSES__*/` placeholder. |
| `build/ana/10-oil.js` … `60-cross.js` | The original 57 analyses in six files: oil, gas, power, coal, carbon, cross-country. |
| `build/ana/70-trade.js` … `82-forward2.js` | The 47 analyses added in the upgrade: trade and dependence (58–65), intensity and efficiency (66–73), the generation mix (74–81), ranking (82–89), series quality (90–96), scenarios and reverse calculations (97–104). |
| `build/build.py` | Concatenates `build/js/*.js` in the order of `PARTS`, splices the analyses at the placeholder, embeds the snapshot, writes `app/EIA-Energy.html`. |
| `build_snapshot.py` | Reads `INTL.txt` (or `INTL.zip`), extracts the 35 series for 12 countries, writes `data/snapshot.json` and `data/raw-extract.csv`. |
| `verify.py` | Independent check in three stages: raw file → snapshot, snapshot → the number the rendered series table prints, and raw file → the figures the rendered analyses print. |

## Rebuilding

```
python3 build_snapshot.py     # only when the raw EIA file changes
python3 build/build.py        # rebuild the single HTML
python3 verify.py             # raw file -> snapshot -> rendered tables and analyses
```

`build_snapshot.py` needs `INTL.txt` (or `INTL.zip`) next to it. `verify.py` prefers `INTL.txt` and falls back to `data/raw-extract.csv`, which is a verbatim long-format dump of the same values.

The self-test runs inside the page: open `EIA-Energy.html?selftest=1`. It reports into `#selftest` and `window.__SELFTEST__`; in headless Chrome, read it with `--dump-dom` and grep for `SELFTEST {`.

## Conventions that must hold

1. **Every figure names its indicator and its year.** In analyses, the `figs()` provenance cell carries the series code and the year; in tables, the year is a column.
2. **A gap is a gap.** `val()` returns `null` for a year that was not published; charts break the line, tables print `—`, and each screen lists the missing years. Nothing is interpolated.
3. **Totals, not components.** When EIA publishes a total and its parts as separate products, the app's headline indicator is the total. `refcons` (54-2) is hidden because it duplicates the total exactly (see LOG §4).
4. **Projections are arithmetic, labelled.** `project()`, `prj()` and every scenario analysis print their formula, mark the base year «مقاس / measured» and the rest «إسقاط / projection», draw projections dashed, and are never attributed to EIA.
5. **Every simulation separates measured from projected and offers the inverse.** Three types: level, share, crossing. Each prints the formula with the numbers substituted, and the reverse calculation states that it is arithmetic, not a feasible or recommended rate.
6. **No causal claims.** Correlation analyses print the coefficient and state what it does and does not show.
7. **A conclusion draws from the data.** Each analysis ends with a sentence that uses its own computed numbers to say what they imply — not a restatement of one figure, and not a description of the table.
8. **Every screen, chart, table, control, indicator and analysis has an explanation** in both languages, with the four fields in the same order.

## Adding an indicator

1. Add a tuple to `IND` in `build_snapshot.py`: key, product-activity code, unit code, Arabic and English names, units, decimals, notes, and `True` if it should be hidden from the pickers.
2. Re-run `build_snapshot.py`; check the printed year range and value count.
3. Add an `INDEX.<key>` entry in `02b`/`02c` with `what`, `ana`, `where`, `why`.
4. It appears automatically in the series, comparison and simulation pickers and in the full CSV.

## Adding an analysis

Append an `ana({...})` call to the relevant `build/ana/*.js` file. Numbering is automatic and follows the order of the `ana()` calls, so **add at the end of the last file for a section, or in a new file with a new `sec()`** — inserting in the middle renumbers every analysis after it, and the README, the LOG and the analyses themselves refer to numbers.

```js
ana({ sec: "trade", inds: ["oilprod", "oilcons"],
  t: ["العنوان", "Title"], s: ["سطر تحت العنوان", "Subtitle"],
  ex: { what: ["...", "..."], ana: ["...", "..."], where: ["...", "..."], why: ["...", "..."] },
  run: function () {
    var L = latest("oilcons", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var c = chg("oilprod", "EGY", 0, 9999);
    return {
      html: figs([["label", fmt(c.b, 1), "unit", "53-1 · " + c.y1]]),
      f: "formula = ... = " + fmt(c.b, 1),
      as: t("الافتراض", "Assumption"),
      cn: t("الخلاصة بأرقام محسوبة", "Conclusion with computed numbers")
    };
  }});
```

Rules for `run()`:

- **Never hard-code a number that the data can compute.** Every figure is read through `val`/`latest`/`chg`/`ratio` at render time, so a rebuilt snapshot cannot leave a stale figure in the text.
- **Guard every analysis.** If the years it needs are missing, return `note(...)` rather than a figure of `—`.
- **Label the assumption.** `as` says what the calculation assumes (same unit, constant rate, no stock change) and what it cannot see.
- **Say what the number implies.** `cn` uses the computed values to make a statement a reader could act on.

## Rebuild and check after any change

1. `python3 build/build.py` — the build prints the number of analysis files and the output size.
2. `google-chrome --headless=new --dump-dom "file://…/EIA-Energy.html?selftest=1"` — the report must show `"errors":[]`, the expected analysis count, and `everyAnalysisHasFormula`/`everyAnalysisHasConclusion` true.
3. `python3 verify.py` — every series figure and every analysis figure must print PASS.
4. Screenshots of each screen in both languages, inspected, not just captured.
