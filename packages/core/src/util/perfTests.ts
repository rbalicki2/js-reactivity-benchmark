import { TestConfig } from "./frameworkTypes";

export interface TestResult {
  sum: number;
  count: number;
}

export interface TimingResult<T> {
  result: T;
  time: number;
}

export function verifyBenchResult(
  config: TestConfig,
  timedResult: TimingResult<TestResult>,
): string | undefined {
  const { expected } = config;
  const { result } = timedResult;

  if (expected.sum !== undefined && result.sum !== expected.sum) {
    return `expected sum ${expected.sum}, got ${result.sum}`;
  }
  if (expected.count !== undefined && result.count !== expected.count) {
    return `expected ${expected.count} computations, got ${result.count}`;
  }
}
