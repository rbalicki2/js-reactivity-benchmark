import { avoidablePropagation } from "./kairo/avoidable";
import { broadPropagation } from "./kairo/broad";
import { deepPropagation } from "./kairo/deep";
import { diamond } from "./kairo/diamond";
import { mux } from "./kairo/mux";
import { repeatedObservers } from "./kairo/repeated";
import { triangle } from "./kairo/triangle";
import { unstable } from "./kairo/unstable";
import { nextTick } from "../util/asyncUtil";
import { fastestTest } from "../util/benchRepeat";
import { PerfResultCallback } from "../util/perfLogging";
import { FrameworkInfo } from "../util/frameworkTypes";
import { mol } from "./kairo/molBench";

const cases = [
  { name: "avoidablePropagation", fn: avoidablePropagation },
  { name: "broadPropagation", fn: broadPropagation },
  { name: "deepPropagation", fn: deepPropagation },
  { name: "diamond", fn: diamond },
  { name: "mux", fn: mux },
  { name: "repeatedObservers", fn: repeatedObservers },
  { name: "triangle", fn: triangle },
  { name: "unstable", fn: unstable },
  { name: "molBench", fn: mol },
];

export async function kairoBench(
  frameworkInfo: FrameworkInfo[],
  logPerfResult: PerfResultCallback,
) {
  const failures = new Map<string, Map<string, string>>();
  // warmup
  for (const c of cases) {
    for (const { framework } of frameworkInfo) {
      const iter = framework.withBuild(() => c.fn(framework));

      // Check an untimed invocation before using this implementation for a timing.
      // Upstream workloads assert during the run and do not return a result.
      const savedAssert = console.assert;
      console.assert = (condition, ...details) => {
        if (condition) return;
        const failed = failures.get(c.name) ?? new Map<string, string>();
        failed.set(framework.name, "failed check: " + (details.join(" ") || c.name));
        failures.set(c.name, failed);
      };
      try {
        iter();
      } finally {
        console.assert = savedAssert;
      }
      if (failures.get(c.name)?.has(framework.name)) {
        framework.cleanup();
        continue;
      }
      iter();

      await nextTick();
      iter();

      framework.cleanup();
    }
  }

  if (globalThis.gc) (globalThis.gc!(), globalThis.gc!());
  await nextTick();

  // actual benchmark
  for (const c of cases) {
    for (const { framework } of frameworkInfo) {
      const failure = failures.get(c.name)?.get(framework.name);
      if (failure) {
        logPerfResult({ framework: framework.name, test: c.name, time: null, skip: failure });
        continue;
      }
      const iter = framework.withBuild(() => {
        const iter = c.fn(framework);
        return iter;
      });

      iter();
      iter();
      await nextTick();

      iter();
      await nextTick();

      const { time } = await fastestTest(10, () => {
        for (let i = 0; i < 500; i++) {
          iter();
        }
      });

      framework.cleanup();
      if (globalThis.gc) (gc!(), gc!());

      logPerfResult({
        framework: framework.name,
        test: c.name,
        time,
      });
    }
  }
}
