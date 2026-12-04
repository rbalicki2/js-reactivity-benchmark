"""Benchmark one committed response that updates 256 distinct, persistent sources."""

import argparse
import csv
import hashlib
import json
import os
from pathlib import Path
import platform
import runpy
from statistics import median
import subprocess
import sys
import tempfile

from paired_results import report as report_pairs
from report import installed_versions

ROOT = Path(__file__).resolve().parents[1]
CASE = "batchDistinctSources 256"
NATIVE = ["pico-js", "alien-signals", "r3", "preact-signals"]


def orders(engines, blocks):
    n = len(engines)
    for block in range(blocks):
        offset = block * n // blocks if blocks < n else block % n
        order = engines[offset:] + engines[:offset]
        yield order if block % 2 == 0 else order[::-1]


def native_orders():
    # Each library occupies every process position once per four blocks.
    for order in ([0, 1, 3, 2], [2, 3, 1, 0]):
        for shift in range(4):
            yield [NATIVE[(i + shift) % 4] for i in order]


def collect(out, work):
    build = runpy.run_path(str(ROOT / "scripts/compare-apis.py"))["build"]
    worker, bundle = build(work)
    registry = json.loads(subprocess.check_output(["node", worker, "--list"]))
    adapters = [fw["slug"] for fw in registry]
    for engine in NATIVE:
        path = work / engine
        subprocess.run(["node", ROOT / "scripts/native/build.mjs", engine, path,
                        ROOT / "vendor/pico-js/src/index.ts", "--response-batch"], check=True)
    samples = []
    process_orders = {"adapter": list(orders(adapters, 5)), "native": list(native_orders())}
    for mode, blocks in process_orders.items():
        for block, order in enumerate(blocks, 1):
            for engine in order:
                args = ([worker, engine] if mode == "adapter" else
                        [ROOT / "scripts/native/measure.mjs", work / engine / "core.mjs"])
                cmd = ["node", "--expose-gc", *args, str(block), "--response-batch"]
                data = json.loads(subprocess.check_output(cmd))
                row, = data["rows"]
                work_done = row["work"]
                if (data["invalid"] or row["test"] != CASE or work_done["counts"] != {"reader": 4}
                        or work_done["steps"] != 4 or work_done["operationsPerResult"] != 256
                        or row["time"] <= 0):
                    raise ValueError(f"Incorrect work or result for {engine}, block {block}")
                samples.append((mode, engine, block, row["time"], work_done["operationsPerSample"]))
    with (out / "samples.csv").open("w") as f:
        writer = csv.writer(f, lineterminator="\n")
        writer.writerow(["api", "library", "block", "milliseconds_per_256_batches", "batches_per_sample"])
        writer.writerows(samples)
    native_samples = {e: [[ms] for mode, eng, _, ms, _ in samples
                          if mode == "native" and eng == e] for e in NATIVE}
    report_pairs(out, [CASE], native_samples, NATIVE, process_orders["native"])
    info = {"system": platform.platform(), "node": bundle["node"],
            "versions": installed_versions(), "process_orders": process_orders,
            "lockfile_sha256": hashlib.sha256((ROOT / "pnpm-lock.yaml").read_bytes()).hexdigest()}
    (out / "environment.json").write_text(json.dumps(info, indent=2) + "\n")
    with (out / "README.md").open("w") as f:
        f.write("# Writing 256 distinct sources in one batch\n\n"
                "Each simulated response writes a different integer to every one of 256 existing sources. One subscriber reads all 256 and sums them once when the batch commits. Before timing, the runner checks each of four successive sums against its closed-form value and checks that exactly four deliveries occurred. Source allocation, subscribing and verification happen outside the timed loop.\n\n"
                "The table reports microseconds per batch (lower is faster). Each fresh Node process reports the fastest of five samples of at least 20 ms at the selected iteration count. The estimate is the median across processes; the range is the observed minimum and maximum. Native code calls each library directly. Adapter timings include the common benchmark interface.\n\n")
        for mode in ("native", "adapter"):
            f.write(f"## {mode.capitalize()} API\n\n| Library | Median µs/batch | Range µs/batch |\n| --- | ---: | ---: |\n")
            rows = {}
            for api, engine, _, ms, _ in samples:
                if api == mode:
                    rows.setdefault(engine, []).append(ms * 1000 / 256)
            for engine, values in sorted(rows.items(), key=lambda row: median(row[1])):
                f.write(f"| {engine} | {median(values):.2f} | {min(values):.2f}–{max(values):.2f} |\n")
            f.write("\n")
        f.write("[Process measurements](samples.csv) · [Paired native comparisons and 95% intervals](comparison.csv) · [Versions and run order](environment.json)\n\n"
                "Run `python3 scripts/response_batches.py --output results/local-response` from the repository root.\n")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, required=True)
    out = parser.parse_args().output.resolve()
    out.mkdir(parents=True, exist_ok=True)
    if gate := os.environ.get("BENCH_GATE"):
        env = dict(os.environ)
        del env["BENCH_GATE"]
        subprocess.run([gate, out / "run.log", sys.executable, __file__, "--output", out], check=True, env=env)
        return
    with tempfile.TemporaryDirectory() as work:
        collect(out, Path(work))


if __name__ == "__main__":
    main()
