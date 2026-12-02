import { ReactiveFramework } from "../../util/reactiveFramework";

function fib(n: number): number {
  if (n < 2) return 1;
  return fib(n - 1) + fib(n - 2);
}

function hard(n: number, _log: string) {
  return n + fib(16);
}

const numbers = Array.from({ length: 5 }, (_, i) => i);

export function mol(framework: ReactiveFramework) {
  let res = [];
  const A = framework.signal(0);
  const B = framework.signal(0);
  const C = framework.computed((ctx) => (A.read(ctx) % 2) + (B.read(ctx) % 2));
  const D = framework.computed((ctx) =>
    numbers.map((i) => ({ x: i + (A.read(ctx) % 2) - (B.read(ctx) % 2) })),
  );
  const E = framework.computed((ctx) =>
    hard(C.read(ctx) + A.read(ctx) + D.read(ctx)[0].x, "E"),
  );
  const F = framework.computed((ctx) => hard(D.read(ctx)[2].x || B.read(ctx), "F"));
  const G = framework.computed(
    (ctx) => C.read(ctx) + (C.read(ctx) || E.read(ctx) % 2) + D.read(ctx)[4].x + F.read(ctx),
  );
  // H:
  framework.effect((ctx) => res.push(hard(G.read(ctx), "H")));
  // I:
  framework.effect((ctx) => res.push(G.read(ctx)));
  // J:
  framework.effect((ctx) => res.push(hard(F.read(ctx), "J")));

  let i = 0;
  return () => {
    i++;
    res.length = 0;
    framework.withBatch(() => {
      B.write(1);
      A.write(1 + i * 2);
    });
    framework.withBatch(() => {
      A.write(2 + i * 2);
      B.write(2);
    });
  };
}
