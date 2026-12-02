"""Validate complete process outputs and compute paired timing intervals."""
import csv
import itertools
import json
import math
import random
import statistics


def validate(path, engine, block, expected, count):
    data = json.loads(path.read_text())
    rows = data["rows"]
    names = [row["test"] for row in rows]
    if (data["block"] != block or data["invalid"] or len(names) != count
            or len(set(names)) != len(names) or (expected and names != expected)
            or any(not isinstance(row["time"], (float, int)) or not math.isfinite(row["time"])
                   or row["time"] <= 0 or row["framework"] != data["framework"] for row in rows)
            or data["framework"].lower().replace(" ", "-") != engine):
        raise ValueError(f"Invalid results: {path}")
    return names, [row["time"] for row in rows]


def report(out, names, records, engines, orders):
    # Each resample uses the same six process blocks for both engines.
    rng = random.Random(1027)
    draws = [rng.choices(range(len(orders)), k=len(orders)) for _ in range(5000)]
    report_path = out / "comparison.csv"
    pending = report_path.with_suffix(".tmp")
    with pending.open("w") as f:
        table = csv.writer(f, lineterminator="\n")
        table.writerow(["workload", "library_a", "library_b", "a_median_ms", "b_median_ms",
                        "change_a_vs_b_percent", "paired_95_low", "paired_95_high"])
        for i, name in enumerate(names):
            for a, b in itertools.combinations(sorted(engines), 2):
                left = [r[i] for r in records[a]]
                right = [r[i] for r in records[b]]
                change = lambda x, y: 100 * (statistics.median(x) / statistics.median(y) - 1)
                samples = sorted(change([left[j] for j in d], [right[j] for j in d]) for d in draws)
                table.writerow([name, a, b, statistics.median(left), statistics.median(right),
                                change(left, right), samples[124], samples[4874]])
    pending.replace(report_path)
    print(report_path, flush=True)
