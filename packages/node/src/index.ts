import {
  frameworkInfo,
  formatPerfResult,
  formatBenchmarkResult,
  PerfResult,
  perfResultHeaders,
  runTests,
  graphBench,
  apiGraphCases,
} from "js-reactivity-benchmark/src/index";

function logLine(line: string): void {
  console.log(line);
}

function logPerfResult(result: PerfResult): void {
  logLine(
    formatBenchmarkResult(result, (time) =>
      "work" in result && time < 0.1 ? time.toPrecision(3) : time.toFixed(2),
    ),
  );
}

async function main() {
  logLine(formatPerfResult(perfResultHeaders()));
  if (process.argv.includes("--api-variants")) {
    await graphBench(frameworkInfo, logPerfResult, apiGraphCases);
    return;
  }
  const run = process.argv.includes("--graph-operations")
    ? graphBench
    : runTests;
  await run(frameworkInfo, logPerfResult);
}

main();
