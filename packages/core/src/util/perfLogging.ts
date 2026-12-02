export type PerfResult = { framework: string; test: string } & (
  | {
      time: number;
      work?: {
        counts: Record<string, number>;
        steps: number;
        operationsPerSample: number;
        operationsPerResult: number;
      };
    }
  | { time: null; skip: string }
);

export interface PerfResultStrings {
  framework: string;
  test: string;
  time: string;
  details?: string;
}

export type PerfResultCallback = (result: PerfResult) => void;

export function perfResultHeaders(): PerfResultStrings {
  return {
    framework: "framework",
    test: "test",
    time: "time",
    details: "work or skip reason",
  };
}

export function formatPerfResult(row: PerfResultStrings): string {
  return [
    row.framework.slice(0, 32).padEnd(32),
    row.test.slice(0, 60).padEnd(60),
    row.time.slice(0, 8).padEnd(8),
    row.details ?? "",
  ].join(" , ");
}

export function formatBenchmarkResult(
  result: PerfResult,
  formatTime: (time: number) => string,
): string {
  let details = "";
  if (result.time === null) details = result.skip;
  else if (result.work) {
    const counts = Object.entries(result.work.counts).map(
      ([name, count]) => name + "=" + count,
    );
    const work = counts.length ? counts.join(" ") : "no callbacks";
    details = `ms/${result.work.operationsPerResult} operations | ${result.work.operationsPerSample} timed operations/sample | ${work} over ${result.work.steps} checked operations`;
  }
  return formatPerfResult({
    framework: result.framework,
    test: result.test,
    time: result.time === null ? "skipped" : formatTime(result.time),
    details,
  });
}
