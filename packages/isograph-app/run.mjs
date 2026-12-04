import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { build } from "esbuild";

const here = fileURLToPath(new URL(".", import.meta.url));
const engines = { pico: "pico-js", alien: "alien-signals", preact: "preact-signals" };
const cases = [
  "S1", "S2", "S3a", "S3b", "S4a", "S4b", "S5a", "S5b", "S6a", "S6b",
  "S7", "S8", "S9a", "S9b", "S10", "S13", "S14", "S15a", "S15b",
  "S12:50", "S12:200", "S12:1000",
];
const { values } = parseArgs({ options: {
  engine: { type: "string" }, scenario: { type: "string" },
  blocks: { type: "string" }, size: { type: "string", default: "reference" },
  mode: { type: "string", default: "timed" }, output: { type: "string" },
  help: { type: "boolean" },
} });
if (values.help) {
  console.log("pnpm bench:app [--engine pico|alien|preact] [--scenario ID] [--size small|reference|large] [--blocks N] [--mode timed|counting] [--output NEW_DIRECTORY]");
  console.log("Scenarios: " + cases.join(", "));
  process.exit(0);
}
function check(condition, message) {
  if (!condition) throw new Error(message);
}
check(process.versions.node.split(".")[0] === "24", "Use Node 24 (published run: 24.12.0).");
check(!values.engine || Object.hasOwn(engines, values.engine), "Unknown engine");
check(!values.scenario || cases.includes(values.scenario), "Unknown case. Use --help for the scenario IDs.");
check(["small", "reference", "large"].includes(values.size), "Unknown size");
check(["timed", "counting"].includes(values.mode), "Unknown mode");
const counting = values.mode === "counting";
const blocks = values.blocks === undefined ? undefined : Number(values.blocks);
check(blocks === undefined || (Number.isSafeInteger(blocks) && blocks >= 1), "--blocks must be a positive integer");
check(!counting || blocks === undefined || blocks === 1, "Counting uses one block at seed 1.");
const selectedEngines = values.engine ? [values.engine] : Object.keys(engines);
const selectedCases = values.scenario ? [values.scenario] : cases;
const rounds = id => counting ? 1 : (blocks ?? (id === "S15a" ? 10 : 5));
const root = resolve(here, "../../results/local");
mkdirSync(root, { recursive: true });
const out = values.output ? resolve(values.output) : mkdtempSync(join(root, "app-"));
if (values.output) mkdirSync(out);
console.log("Process records: " + out);
for (const engine of selectedEngines) {
  await build({
    absWorkingDir: here, entryPoints: ["driver.ts"], bundle: true,
    platform: "node", format: "esm", target: "esnext", logLevel: "error",
    outfile: join(out, engine + ".mjs"),
    alias: { engine: join(here, "engine-" + engine + ".ts"), "pico-js": join(here, "vendor/pico-entry.ts") },
    define: { COUNTING: String(counting), AUTO_COLLECT: "false", SYNC_DISPOSE: "false",
      BATCH_FN: "false", ISSUE_TRANSIENT: "false", DERIVED_EQUALS: "false", STORE_EQUALS: "false",
      PICO_COUNT: "false", MODEL_SKIP: "true", SELECTORS_LAZY: "false", SELECTORS_NOOP: "true" },
  });
}
const measurements = new Map();
for (let block = 1; block <= Math.max(...selectedCases.map(rounds)); block++) {
  const start = (block - 1) % selectedEngines.length;
  const order = [...selectedEngines.slice(start), ...selectedEngines.slice(0, start)];
  for (const id of selectedCases) {
    if (block > rounds(id)) continue;
    const [scenario, depth] = id.split(":");
    const seed = counting ? 1 : block * 1000003;
    for (const engine of order) {
      const args = [join(out, engine + ".mjs"), scenario, values.size, String(seed), values.mode];
      if (depth) args.push(depth);
      const raw = execFileSync(process.execPath, args, {
        encoding: "utf8", env: { ...process.env, PICO_SCHED: "updates2", IDLE_GC: "0" },
      });
      writeFileSync(join(out, [values.mode, id.replace(":", "-"), engine, block, "json"].join(".")), raw);
      const r = JSON.parse(raw);
      check(r.engine === engines[engine] && r.scenario === scenario && r.seed === seed &&
        r.size === values.size && r.mode === values.mode, "Driver metadata mismatch");
      if (depth) check(r.depth === Number(depth), "Driver depth mismatch");
      if (depth && !r.pass) {
        check(id === "S12:1000" && /call stack/i.test(r.error), "Unexpected recursion failure: " + r.error);
        console.log(id, engine, "excluded:", r.error);
        continue;
      }
      const ms = depth ? r.ms : scenario === "S1" ? r.cold.total : r.warm.total.p50;
      check(Number.isFinite(ms) && ms >= 0, "Invalid primary timing for " + id);
      if (counting) {
        check(depth || r.counts, "Missing work counts for " + id);
        console.log(id, engine, "counted");
        continue;
      }
      const key = id + " " + engine;
      if (!measurements.has(key)) measurements.set(key, []);
      measurements.get(key).push(ms);
    }
  }
}
if (!counting) {
  console.log("Median primary latency in milliseconds (individual runs in the JSON files)");
  for (const [key, times] of measurements) {
    times.sort((a, b) => a - b);
    const middle = Math.floor(times.length / 2);
    const median = times.length % 2 ? times[middle] : (times[middle - 1] + times[middle]) / 2;
    console.log(key, median.toFixed(3), "(" + times.length + " runs)");
  }
}
