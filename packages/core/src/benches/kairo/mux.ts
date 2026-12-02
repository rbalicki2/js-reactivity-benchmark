import { ReactiveFramework } from "../../util/reactiveFramework";

export function mux(bridge: ReactiveFramework) {
  let heads = new Array(100).fill(null).map((_) => bridge.signal(0));
  const mux = bridge.computed((ctx) => {
    return Object.fromEntries(heads.map((h) => h.read(ctx)).entries());
  });
  const splited = heads
    .map((_, index) => bridge.computed((ctx) => mux.read(ctx)[index]))
    .map((x) => bridge.computed((ctx) => x.read(ctx) + 1));

  splited.forEach((x) => {
    bridge.effect((ctx) => x.read(ctx));
  });
  return () => {
    for (let i = 0; i < 10; i++) {
      bridge.withBatch(() => {
        heads[i].write(i);
      });
      console.assert(splited[i].read() === i + 1);
    }
    for (let i = 0; i < 10; i++) {
      bridge.withBatch(() => {
        heads[i].write(i * 2);
      });
      console.assert(splited[i].read() === i * 2 + 1);
    }
  };
}
