"""Build direct API implementations, validate each fixture, and run six balanced process blocks."""
import fcntl
import hashlib
import itertools
import json
from pathlib import Path
import shutil
import subprocess
import sys
from paired_results import report, validate

ROOT = Path(__file__).resolve().parents[1]
NATIVE = ROOT / "scripts/native"
ENGINES = ("pico-js", "alien-signals", "preact-signals")
ORDERS = tuple(itertools.permutations(ENGINES))


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def compare(out, pico_entry, gate):
    out.mkdir(parents=True, exist_ok=True)
    if gate:
        # Reserve the host once so another performance run cannot separate
        # measurements within a block or perturb one library's process.
        subprocess.run([gate, str(out / "host.log"), sys.executable, __file__, str(out), str(pico_entry)], check=True)
        return
    with (out / "run.lock").open("a") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        if not (ROOT / "packages/core/node_modules/.bin/esbuild").exists():
            subprocess.run(["pnpm", "install", "--frozen-lockfile"], cwd=ROOT, check=True)
        node = shutil.which("node")
        manifest = {"node": subprocess.check_output([node, "-v"], text=True).strip(),
                    "orders": ORDERS, "worker_sha256": digest(NATIVE / "measure.mjs"),
                    "pico_entry_sha256": digest(pico_entry), "engines": {}}
        revision = subprocess.run(["git", "rev-parse", "HEAD"], cwd=ROOT, capture_output=True, text=True)
        if revision.returncode == 0:
            manifest["benchmark_revision"] = revision.stdout.strip()
        manifest["lockfile_sha256"] = digest(ROOT / "pnpm-lock.yaml")
        checks = []
        for engine in ENGINES:
            dest = out / engine
            subprocess.run([node, NATIVE / "build.mjs", engine, dest, pico_entry], check=True)
            bundle = dest / "core.mjs"
            results = json.loads(subprocess.check_output([node, NATIVE / "measure.mjs", bundle, "--validate"]))
            (dest / "checks.json").write_text(json.dumps(results, indent=2))
            counts = [(r["test"], r["steps"], r["counts"].get("reader",0)) for r in results]
            if len(counts) != 37 or (checks and checks != counts):
                raise ValueError(f"Wrong result, workload or listener count in {engine}")
            checks = counts
            manifest["engines"][engine] = digest(bundle)
        metadata = json.dumps(manifest, sort_keys=True, indent=2)
        manifest_path = out / "inputs.json"
        if manifest_path.exists() and manifest_path.read_text() != metadata:
            raise ValueError("The inputs changed. Use a fresh results directory.")
        manifest_path.write_text(metadata)
        names = []
        records = {engine: [] for engine in ENGINES}
        for block, order in enumerate(ORDERS, 1):
            units = []
            for engine in order:
                dest = out / f"{block}-{engine}.json"
                if not dest.exists():
                    tmp = dest.with_suffix(".partial")
                    with tmp.open("w") as stream, dest.with_suffix(".log").open("w") as log:
                        subprocess.run([node,"--expose-gc", NATIVE / "measure.mjs", out / engine / "core.mjs",
                                        str(block)], stdout=stream, stderr=log, check=True)
                    validate(tmp,engine,block,names,57)
                    tmp.replace(dest)
                names, times = validate(dest,engine,block,names,57)
                records[engine].append(times)
                work = [r["work"] for r in json.loads(dest.read_text())["rows"][20:]]
                normalized = [(r["operationsPerResult"],r["steps"],r["counts"].get("reader",0)) for r in work]
                if units and units != normalized:
                    raise ValueError(f"Unequal workload sizes or notification counts for {engine} in block {block}")
                units=normalized
        report(out,names,records,ENGINES,ORDERS)


if __name__ == "__main__":
    compare(Path(sys.argv[1]),Path(sys.argv[2]),None)
