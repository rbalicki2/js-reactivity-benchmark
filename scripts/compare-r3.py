"""Run one local Pico/r3 comparison and export every result, including skipped cases."""
import argparse
import csv
import json
import os
from pathlib import Path
import runpy
import subprocess

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--output", required=True, type=Path)
args = parser.parse_args()
out = args.output.resolve()
out.mkdir(parents=True, exist_ok=True)
build = runpy.run_path(str(Path(__file__).with_name("compare-apis.py")))["build"]
worker, manifest = build(out)
manifest.pop("order")
manifest["engines"] = ["r3", "pico-js"]
(out / "environment.json").write_text(json.dumps(manifest, indent=2))
engines = {}
for engine in manifest["engines"]:
    dest = out / f"{engine}.json"
    tmp = dest.with_suffix(".partial")
    cmd = ["node", "--expose-gc", str(worker), engine, "1", "--with-api-variants"]
    if engine == "r3":
        cmd.append("--owned-fields")
    with dest.with_suffix(".log").open("w") as log:
        if gate := os.environ.get("BENCH_GATE"):
            subprocess.run([gate, str(tmp), *cmd], stderr=log, check=True)
        else:
            with tmp.open("w") as stream:
                subprocess.run(cmd, stdout=stream, stderr=log, check=True)
    data = json.loads(tmp.read_text())
    rows = {r["test"]: r for r in data["rows"]}
    assert len(rows) == len(data["rows"]) == (107 if engine == "r3" else 91)
    tmp.replace(dest)
    engines[engine] = rows, data["invalid"]

pico, pico_invalid = engines["pico-js"]
r3, r3_invalid = engines["r3"]
assert set(pico) == {name for name in r3 if "owned field" not in name}
with (out / "comparison.csv").open("w") as f:
    writer = csv.writer(f)
    writer.writerow(["workload", "Pico control", "Pico ms", "r3 ms", "r3 change vs Pico (%)", "exclusion"])
    for name, r in r3.items():
        control = name.replace("owned field ", "")
        p = pico[control]
        reason = r.get("skip") or p.get("skip") or r3_invalid.get(name) or pico_invalid.get(control)
        if reason:
            writer.writerow([name, control, "", "", "", reason])
        else:
            writer.writerow([name, control, p["time"], r["time"], 100 * (r["time"] / p["time"] - 1), ""])
print(out / "comparison.csv")
