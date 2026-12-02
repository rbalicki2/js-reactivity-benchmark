import { expect, test } from "vitest";
import { allFrameworks } from "../frameworksList";
import { graphCases } from "./graphOperations";
import { checkGraphCase } from "./graphBench";

for (const { framework } of allFrameworks) {
  test(
    framework.name + " | graph operations produce their observable results",
    () => {
      for (const c of graphCases) {
        const result = checkGraphCase(framework, c);
        if ("skip" in result) {
          if (c.name.startsWith("repeatedBatchWrites"))
            expect(framework.singleWritePerBatch).toBe(true);
          else {
            expect(c.name).toMatch(
              /^(effectChurn|replaceEffect|writesAfterChurn)/,
            );
            expect(framework.effectWithDispose).toBeUndefined();
          }
        } else expect(result.steps).toBeGreaterThan(0);
      }
    },
  );
}

for (const { framework: fw } of allFrameworks) {
  const observe = fw.effectWithDispose?.bind(fw);
  if (!observe) continue;
  test(fw.name + " | dispose one reader while another remains", () => {
    let first = -1,
      second = -1;
    const scope = fw.withBuild(() => {
      const input = fw.signal(0);
      const stop = observe((ctx) => {
        first = input.read(ctx);
      });
      fw.effect((ctx) => {
        second = input.read(ctx);
      });
      return { input, stop };
    });
    try {
      fw.withBatch(() => {});
      fw.withBatch(() => scope.input.write(1));
      expect([first, second]).toEqual([1, 1]);
      scope.stop();
      fw.withBatch(() => scope.input.write(2));
      expect([first, second]).toEqual([1, 2]);
    } finally {
      fw.cleanup();
    }
  });
}
