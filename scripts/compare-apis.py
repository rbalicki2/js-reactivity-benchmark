"""Compare Pico, Alien and Preact on 20 upstream and 38 added workloads using native public APIs."""
import argparse
import fcntl
import hashlib
import itertools
import json
import os
from pathlib import Path
import shutil
import subprocess
from paired_results import report, validate

ROOT = Path(__file__).resolve().parents[1]
CORE = ROOT / "packages/core"
ENGINES = ("pico-js", "preact-signals")
ORDERS = list(itertools.permutations(ENGINES)) * 3


def build(out, pico_entry=ROOT / "vendor/pico-js/src/index.ts"):
    deps = Path(os.environ.get("BENCH_CORE_DEPS", CORE / "node_modules")).resolve()
    if not (deps / ".bin/esbuild").exists():
        subprocess.run(["pnpm", "install", "--frozen-lockfile"], cwd=ROOT, check=True)
    env = dict(os.environ, NODE_PATH=str(deps))
    bundle = out / "core.mjs"
    subprocess.run([deps / ".bin/esbuild", CORE / "src/index.ts", "--bundle",
                    "--format=esm", "--target=esnext", "--outfile=" + str(bundle),
                    "--alias:@isograph/pico-js=" + str(pico_entry.resolve())],
                   cwd=ROOT, env=env, check=True)
    worker = out / "measure.mjs"
    shutil.copyfile(ROOT / "scripts/measure.mjs", worker)
    return worker, {"bundle": hashlib.sha256(bundle.read_bytes()).hexdigest(),
                    "worker": hashlib.sha256(worker.read_bytes()).hexdigest(),
                    "node": subprocess.check_output(["node", "--version"], text=True).strip(),
                    "order": ORDERS}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--gate", default=os.environ.get("BENCH_GATE"),
                        help="shared host wrapper accepting output path and command")
    modes = parser.add_mutually_exclusive_group()
    modes.add_argument("--adapter-comparison", action="store_true", help="diagnostic: run the two-library adapter suite")
    modes.add_argument("--with-api-variants", action="store_true",
                       help="diagnostic: compare the compatibility implementation and alternative APIs")
    modes.add_argument("--one-time-read-controls", action="store_true",
                        help="isolate cache lifetime, notification method and batching")
    modes.add_argument("--confirm-one-time-reads", action="store_true",
                       help="run the full 91-case suite before the eight controls")
    parser.add_argument("--pico-entry", type=Path, default=ROOT / "vendor/pico-js/src/index.ts",
                        help="Pico module exposing the benchmark adapter API")
    args = parser.parse_args()
    if not (args.adapter_comparison or args.with_api_variants or args.one_time_read_controls or args.confirm_one_time_reads):
        from compare_native import compare
        compare(args.output.resolve(), args.pico_entry.resolve(), args.gate)
        return
    flag, count = "--recommended", 58
    if args.with_api_variants:
        flag, count = "--with-api-variants", 91
    if args.one_time_read_controls:
        flag, count = "--one-time-read-controls", 8
    if args.confirm_one_time_reads:
        flag, count = "--confirm-one-time-reads", 99
    out = args.output.resolve()
    out.mkdir(parents=True, exist_ok=True)
    with (out / "run.lock").open("a") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        worker, manifest = build(out, args.pico_entry)
        manifest["pico_entry"] = str(args.pico_entry.resolve())
        manifest["mode"] = flag
        manifest_path = out / "inputs.json"
        metadata = json.dumps(manifest, sort_keys=True, indent=2)
        if manifest_path.exists() and manifest_path.read_text() != metadata:
            raise ValueError("Inputs have changed. Use a fresh output directory.")
        manifest_path.write_text(metadata)
        names = []
        records = {engine: [] for engine in ENGINES}
        for block, order in enumerate(ORDERS, 1):
            for engine in order:
                dest = out / f"{block}-{engine}.json"
                if not dest.exists():
                    cmd = [shutil.which("node"), "--expose-gc", str(worker), engine, str(block),
                           flag]
                    tmp = dest.with_suffix(".partial")
                    with dest.with_suffix(".log").open("a") as log:
                        if args.gate:
                            subprocess.run([args.gate, str(tmp), *cmd], stderr=log, check=True)
                        else:
                            with tmp.open("w") as f:
                                subprocess.run(cmd, stdout=f, stderr=log, check=True)
                    validate(tmp, engine, block, names, count)
                    tmp.replace(dest)
                names, times = validate(dest, engine, block, names, count)
                records[engine].append(times)
        if flag == "--recommended":
            for block in range(1, len(ORDERS) + 1):
                data = [json.loads((out / f"{block}-{engine}.json").read_text()) for engine in ENGINES]
                for pico, preact in zip(data[0]["rows"][20:], data[1]["rows"][20:]):
                    for field in ("operationsPerResult", "steps"):
                        if pico["work"][field] != preact["work"][field]:
                            raise ValueError(f"{pico['test']} has unequal {field}")
                    if pico["work"]["counts"].get("reader", 0) != preact["work"]["counts"].get("reader", 0):
                        raise ValueError(f"{pico['test']} delivered a different number of reader callbacks")
        report(out, names, records, ENGINES, ORDERS)


if __name__ == "__main__":
    main()
