import { ReactiveFramework } from "../../util/reactiveFramework";
import { busy } from "./util";

/** avoidable change propagation  */
export function avoidablePropagation(bridge: ReactiveFramework) {
  let head = bridge.signal(0);
  let computed1 = bridge.computed((ctx) => head.read(ctx));
  let computed2 = bridge.computed((ctx) => (computed1.read(ctx), 0));
  let computed3 = bridge.computed((ctx) => (busy(), computed2.read(ctx) + 1)); // heavy computation
  let computed4 = bridge.computed((ctx) => computed3.read(ctx) + 2);
  let computed5 = bridge.computed((ctx) => computed4.read(ctx) + 3);
  bridge.effect((ctx) => {
    computed5.read(ctx);
    busy(); // heavy side effect
  });

  return () => {
    bridge.withBatch(() => {
      head.write(1);
    });
    console.assert(computed5.read() === 6);
    for (let i = 0; i < 1000; i++) {
      bridge.withBatch(() => {
        head.write(i);
      });
      console.assert(computed5.read() === 6);
    }
  };
}
