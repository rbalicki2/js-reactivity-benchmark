"""Collect the complete adapter and direct-API results on one machine."""
import argparse
import csv
import hashlib
import json
import math
import os
from pathlib import Path
import platform
import runpy
import shutil
from statistics import median
import subprocess
import sys

from compare_native import compare, ENGINES

ROOT = Path(__file__).resolve().parents[1]
BLOCKS = 5


def load(path):
    return json.loads(path.read_text())


def write_json(path, data):
    path.write_text(json.dumps(data, indent=2) + "\n")


def installed_versions():
    command = ["pnpm", "--filter", "js-reactivity-benchmark", "list", "--depth", "0", "--json"]
    packages = json.loads(subprocess.check_output(command, cwd=ROOT))[0]["devDependencies"]
    versions = {name: value["version"] for name, value in sorted(packages.items())}
    versions["@isograph/pico-js"] = load(ROOT / "vendor/pico-js/package.json")["upstreamRevision"]
    core_entry = subprocess.check_output(
        ["node", "-p", "require.resolve('@preact/signals-core', {paths: [require.resolve('@preact/signals')]})"],
        cwd=ROOT / "packages/core", text=True)
    versions["@preact/signals-core"] = load(Path(core_entry.strip()).parents[1] / "package.json")["version"]
    versions["r3_source_sha256"] = hashlib.sha256((ROOT / "packages/core/src/vendor/r3/index.ts").read_bytes()).hexdigest()
    return versions


def check_record(path, name, block, expected):
    data = load(path)
    rows = data["rows"]
    names = [r["test"] for r in rows]
    if (data["framework"] != name or data["block"] != block or len(set(names)) != 57
            or len(rows) != 57 or (expected and names != expected)):
        raise ValueError(f"Incomplete or different workloads for {name} in block {block}")
    if not set(data["invalid"]).issubset(names):
        raise ValueError(f"Unmapped assertion failure in {path}")
    for i, r in enumerate(rows):
        if r["framework"] != name:
            raise ValueError(f"Unexpected framework in {path}")
        if r["time"] is None:
            if not r.get("skip"):
                raise ValueError(f"Missing skip reason in {path}")
        else:
            if not math.isfinite(r["time"]) or r["time"] <= 0:
                raise ValueError(f"Invalid timing in {path}")
            if i >= 20:
                w = r["work"]
                if (w["operationsPerResult"] <= 0 or w["steps"] <= 0
                        or r["time"] * w["operationsPerSample"] / w["operationsPerResult"] < 20 - 1e-9):
                    raise ValueError(f"Incorrect operation count or sample under 20 ms in {path}")
    return data, names


def get_records(out, work):
    build = runpy.run_path(str(ROOT / "scripts/compare-apis.py"))["build"]
    worker, build_info = build(work)
    engines = json.loads(subprocess.check_output(["node", worker, "--list"]))
    # Space the five starting positions around the full list. Reverse direction
    # in alternating blocks so immediate neighbors also change between blocks.
    orders = []
    for block in range(BLOCKS):
        offset = block * len(engines) // BLOCKS
        order = engines[offset:] + engines[:offset]
        orders.append(order if block % 2 == 0 else list(reversed(order)))
    raw = out / "adapter-records"
    raw.mkdir(exist_ok=True)
    manifest = {"node": build_info["node"], "system": platform.system(), "release": platform.release(),
                "architecture": platform.machine(), "adapter_bundle_sha256": build_info["bundle"],
                "adapter_worker_sha256": build_info["worker"],
                "lockfile_sha256": hashlib.sha256((ROOT / "pnpm-lock.yaml").read_bytes()).hexdigest(),
                "versions": installed_versions(),
                "adapter_orders": [[e["name"] for e in order] for order in orders]}
    if sys.platform == "darwin":
        manifest["cpu"] = subprocess.check_output(["sysctl", "-n", "machdep.cpu.brand_string"], text=True).strip()
    target = out / "environment.json"
    if target.exists() and load(target) != manifest:
        raise ValueError("Inputs changed. Use a fresh output directory.")
    write_json(target, manifest)
    records = {e["name"]: [] for e in engines}
    names = []
    for block, order in enumerate(orders, 1):
        for engine in order:
            name, slug = engine["name"], engine["slug"]
            path = raw / f"{block}-{slug}.json"
            if not path.exists():
                pending = path.with_suffix(".tmp")
                with pending.open("w") as f:
                    subprocess.run(["node", "--expose-gc", worker, slug, str(block), "--recommended"],
                                   cwd=ROOT, stdout=f, check=True)
                check_record(pending, name, block, names)
                pending.replace(path)
            record, names = check_record(path, name, block, names)
            records[name].append(record)
    return names, records


def markdown_table(headers, rows):
    return "\n".join(" | ".join(map(str, row)) for row in [headers, ["---"] * len(headers), *rows])


def adapter_table(out, names, records):
    libraries = sorted(records, key=str.casefold)
    rows, exclusions, matrix = [], [], {}
    for i, name in enumerate(names):
        cells, unit = [], None
        for library in libraries:
            dataset = records[library]
            samples = [d["rows"][i] for d in dataset]
            skips = {r["skip"] for r in samples if "skip" in r}
            failures = sorted({f for d in dataset for f in d["invalid"].get(name, [])})
            if any("skip" in r for r in samples) != all("skip" in r for r in samples):
                raise ValueError(f"Inconsistent capability: {name}, {library}")
            if i >= 20 and not skips:
                current = {(r["work"]["operationsPerResult"], r["work"]["steps"]) for r in samples}
                if len(current) != 1 or (unit and unit != current):
                    raise ValueError(f"Mismatched measurement units: {name}, {library}")
                unit = current
            if skips or failures:
                status = "failed check" if failures or any(r.startswith("failed check:") for r in skips) else "unsupported"
                exclusions.append([name, library, status, "; ".join(failures or sorted(skips))])
                value, cell = "", status
            else:
                value = median(r["time"] for r in samples)
                cell = f"{value:.3g}"
                status = "ok"
            rows.append([name, library, value, status])
            cells.append(cell)
        matrix[name] = cells
    with (out / "adapter.csv").open("w") as f:
        w = csv.writer(f, lineterminator="\n")
        w.writerow(["workload", "library", "median_ms", "status"])
        w.writerows(rows)
    with (out / "exclusions.csv").open("w") as f:
        w = csv.writer(f, lineterminator="\n")
        w.writerow(["workload", "library", "status", "reason"])
        w.writerows(exclusions)
    table = markdown_table(["Workload (ms)", *libraries], [[name, *cells] for name, cells in matrix.items()])
    (out / "adapters.md").write_text(
        "# Adapter results\n\nEach cell gives the median of five fresh-process measurements in milliseconds. "
        "Lower times indicate faster execution. A failed check in any block excludes the measurement. "
        "[Full precision](adapter.csv) · [Excluded measurements](exclusions.csv) · [Process records](adapter-records/)\n\n"
        + table + "\n")

    return preview_table(libraries, matrix)


def preview_table(libraries, matrix):
    featured = [
        ("createSignals", "Create signals"),
        ("diamond", "Diamond graph"),
        ("reorder 100", "Reverse 100 inputs"),
        ("repeatedBatchWrites 100", "Batch 100 writes"),
        ("projectedField rare 100", "Shared field, 100 readers"),
    ]
    return markdown_table(["Library", *(title for _, title in featured)],
                          [[e, *(matrix[n][i] for n, _ in featured)] for i, e in enumerate(libraries)])


def native_table(out, work, names):
    native = work / "direct"
    compare(native, ROOT / "vendor/pico-js/src/index.ts", None)
    dest = out / "native-records"
    dest.mkdir(exist_ok=True)
    manifest = load(native / "inputs.json")
    # A source digest remains reproducible when the fork is published as a single commit.
    manifest.pop("benchmark_revision", None)
    write_json(dest / "inputs.json", manifest)
    values = {}
    for engine in sorted(ENGINES):
        groups = []
        for block in range(1, len(manifest["orders"]) + 1):
            path = native / f"{block}-{engine}.json"
            shutil.copyfile(path, dest / path.name)
            data = load(path)
            check_record(path, data["framework"], block, names)
            groups.append(data["rows"])
        actual = [r["test"] for r in groups[0]]
        if actual != names:
            raise ValueError(f"Native workload names differ for {engine}")
        values[groups[0][0]["framework"]] = [median(row["time"] for row in sample) for sample in zip(*groups)]
    shutil.copyfile(native / "comparison.csv", out / "native-pairs.csv")
    libraries = sorted(values, key=str.casefold)
    table = markdown_table(["Workload (ms)", *libraries],
                           [[name, *(f"{values[e][i]:.3g}" for e in libraries)] for i, name in enumerate(names)])
    (out / "native.md").write_text(
        "# Native API results\n\nEach cell gives the median time in milliseconds across six blocks, one for each library order. "
        "The pairwise CSV reports the percentage change in A’s time relative to B and a pointwise paired 95% bootstrap interval. "
        "A negative change means A was faster. "
        "[Pairwise comparisons](native-pairs.csv) · [Process records](native-records/)\n\n" + table + "\n")

    return preview_table(libraries, {name: [f"{values[e][i]:.3g}" for e in libraries]
                                     for i, name in enumerate(names)})


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=ROOT / "results/local")
    parser.add_argument("--update-readme", action="store_true", help="replace the example table in the repository README")
    args = parser.parse_args()
    if args.update_readme and args.output.resolve() != ROOT / "results/published":
        parser.error("use --output results/published when updating the README")
    out = args.output.resolve()
    out.mkdir(parents=True, exist_ok=True)
    if gate := os.environ.get("BENCH_GATE"):
        env = dict(os.environ)
        del env["BENCH_GATE"]
        subprocess.run([gate, out / "run.log", sys.executable, __file__, *sys.argv[1:]], env=env, check=True)
        return
    work = out / ".build"
    work.mkdir(exist_ok=True)
    names, records = get_records(out, work)
    adapter_preview = adapter_table(out, names, records)
    native_preview = native_table(out, work, names)
    if args.update_readme:
        readme = ROOT / "README.md"
        text = readme.read_text()
        for marker, preview in [("adapter", adapter_preview), ("native", native_preview)]:
            start, end = f"<!-- {marker}:start -->", f"<!-- {marker}:end -->"
            before, remainder = text.split(start, 1)
            _, after = remainder.split(end, 1)
            text = before + start + "\n\n" + preview + "\n\n" + end + after
        readme.write_text(text)
    print(f"Validated all {len(names)} workloads. See {out / 'adapters.md'} and {out / 'native.md'}.")


if __name__ == "__main__":
    main()
