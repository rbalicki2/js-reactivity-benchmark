import { fastestTest } from "../util/benchRepeat";
import type { FrameworkInfo } from "../util/frameworkTypes";
import type { PerfResultCallback } from "../util/perfLogging";
import type { ReactiveFramework } from "../util/reactiveFramework";
import {
  graphCases,
  idiomaticGraphCases,
  type GraphCase,
} from "./graphOperations";

const minimumSampleMs = 20;

/** Check observable values and count work without instrumenting the timed graph. */
export function checkGraphCase(fw: ReactiveFramework, c: GraphCase) {
  const counts: Record<string, number> = {};
  const graph = fw.withBuild(() =>
    c.build(fw, (name) => {
      counts[name] = (counts[name] ?? 0) + 1;
    }),
  );
  try {
    if ("skip" in graph) return graph;
    try {
      fw.withBatch(() => {});
      graph.prepare?.();
      for (const name of Object.keys(counts)) counts[name] = 0;
      const steps = c.checkSteps ?? 4;
      for (let round = 1; round <= steps; round++) {
        const value = graph.run(round);
        const expected = graph.expected(round);
        if (value !== expected)
          throw new Error(
            fw.name +
              " / " +
              c.name +
              " round " +
              round +
              ": expected " +
              expected +
              ", got " +
              value,
          );
      }
      if (c.readerRunsPerStep !== undefined && counts.reader !== steps * c.readerRunsPerStep)
        throw new Error(fw.name + " / " + c.name + ": expected " + (steps * c.readerRunsPerStep) + " committed reads, got " + counts.reader);
      const timedPhaseCounts = { ...counts };
      graph.checkAfterWrites?.(steps);
      return { counts: timedPhaseCounts, steps };
    } finally {
      graph.dispose?.();
    }
  } finally {
    fw.cleanup();
  }
}

export async function graphBench(
  frameworkInfo: FrameworkInfo[],
  log: PerfResultCallback,
  cases?: ReadonlyArray<GraphCase>,
) {
  for (const [index, workload] of (cases ?? graphCases).entries()) {
    for (const { framework: fw } of frameworkInfo) {
      const c =
        !cases && fw.synchronousValueSubscriptions
          ? idiomaticGraphCases[index]
          : workload;
      const result = checkGraphCase(fw, c);
      const row = { framework: fw.name, test: c.name };
      if ("skip" in result) {
        log({ ...row, time: null, skip: result.skip });
        continue;
      }
      globalThis.gc?.();
      const graph = fw.withBuild(() => c.build(fw));
      try {
        if ("skip" in graph)
          throw new Error(fw.name + " changed benchmark capability");
        try {
          fw.withBatch(() => {});
          graph.prepare?.();
          let round = 0;
          for (let i = 0; i < 4; i++) graph.run(++round);
          let last = 0;
          let blocks = 1;
          for (;;) {
            const operationsPerSample = c.iterations * blocks;
            const { time } = await fastestTest(5, () => {
              for (let i = 0; i < operationsPerSample; i++)
                last = graph.run(++round);
            });
            if (last !== graph.expected(round))
              throw new Error(
                `${fw.name} / ${c.name}: incorrect final value ${last} at operation ${round}`,
              );
            if (time >= minimumSampleMs) {
              log({
                ...row,
                time: time / blocks,
                work: {
                  ...result,
                  operationsPerSample,
                  operationsPerResult: c.iterations,
                },
              });
              break;
            }
            // Aim above the minimum to avoid repeating a sample near the threshold.
            blocks *= time === 0 ? 16 : Math.max(2, Math.ceil((2 * minimumSampleMs) / time));
          }
        } finally {
          graph.dispose?.();
        }
      } finally {
        fw.cleanup();
      }
    }
  }
}
