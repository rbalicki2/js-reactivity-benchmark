import { Counter } from "../../util/counter";
import { ReactiveFramework } from "../../util/reactiveFramework";

/** worst case. */
export function unstable(bridge: ReactiveFramework) {
  let head = bridge.signal(0);
  const double = bridge.computed((ctx) => head.read(ctx) * 2);
  const inverse = bridge.computed((ctx) => -head.read(ctx));
  let current = bridge.computed((ctx) => {
    let result = 0;
    for (let i = 0; i < 20; i++) {
      result += head.read(ctx) % 2 ? double.read(ctx) : inverse.read(ctx);
    }
    return result;
  });

  let callCounter = new Counter();
  bridge.effect((ctx) => {
    current.read(ctx);
    callCounter.count++;
  });
  return () => {
    bridge.withBatch(() => {
      head.write(1);
    });
    console.assert(current.read() === 40, "unstable: expected 40 after writing 1");
    const atleast = 100;
    callCounter.count = 0;
    for (let i = 0; i < 100; i++) {
      bridge.withBatch(() => {
        head.write(i);
      });
      // console.assert(current.read() === i % 2 ? i * 2 * 10 : i * -10);
    }
    console.assert(callCounter.count === atleast, "unstable: expected 100 effect executions");
  };
}
