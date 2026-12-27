#!/usr/bin/env python3
"""Assemble the single-file app from the snapshot, the shell and the scripts.

    python3 build/build.py
"""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PARTS = ["01-data.js", "01b-helpers.js", "02a-explain.js", "02b-index-oilgas.js", "02c-index-power.js",
         "03-charts.js", "04-screens.js", "04b-sim.js", "05-shell.js"]


def main():
    snap = open(os.path.join(ROOT, "data", "snapshot.json"), encoding="utf-8").read()
    shell = open(os.path.join(ROOT, "build", "shell.html"), encoding="utf-8").read()
    jsdir = os.path.join(ROOT, "build", "js")
    core = "\n".join(open(os.path.join(jsdir, f), encoding="utf-8").read() for f in PARTS)
    anadir = os.path.join(ROOT, "build", "ana")
    files = sorted(f for f in os.listdir(anadir) if f.endswith(".js"))
    anajs = "\n".join(open(os.path.join(anadir, f), encoding="utf-8").read() for f in files)
    assert "/*__ANALYSES__*/" in core, "analyses placeholder missing"
    core = core.replace("/*__ANALYSES__*/", anajs)
    html = shell.replace("/*__DATA__*/", snap).replace("/*__APPJS__*/", core)
    out = os.path.join(ROOT, "app", "EIA-Energy.html")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, "w", encoding="utf-8").write(html)
    print("analyses files:", len(files))
    print("app/EIA-Energy.html:", os.path.getsize(out), "bytes")


if __name__ == "__main__":
    main()
