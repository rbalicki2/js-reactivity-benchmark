import type {
  Computed,
  ReactiveFramework,
  ReadContext,
  Signal,
} from "../util/reactiveFramework";

type Tick = (name: string) => void;
type Disposer = () => void;
type Observe = (fn: (ctx?: ReadContext) => void) => Disposer;

interface Operation {
  run(round: number): number;
  expected(round: number): number;
  prepare?(): void;
  dispose?(): void;
  checkAfterWrites?(round: number): void;
}

export interface Skipped {
  skip: string;
}

export interface GraphCase {
  name: string;
  iterations: number;
  checkSteps?: number;
  readerRunsPerStep?: number;
  build(fw: ReactiveFramework, tick?: Tick): Operation | Skipped;
}

// A single-value listener receives the initial value as well as later changes.
function subscribe<T>(
  fw: ReactiveFramework,
  node: Computed<T>,
  listener: (value: T) => void,
): Disposer {
  if (node.subscribe) return node.subscribe(listener);
  if (fw.effectWithDispose)
    return fw.effectWithDispose((ctx) => listener(node.read(ctx)));
  throw new Error(fw.name + " has no removable subscription");
}

function canSubscribe<T>(fw: ReactiveFramework, node: Computed<T>): boolean {
  return !!(node.subscribe || fw.effectWithDispose);
}

// The common suite uses a batch to commit a write on frameworks with deferred
// effects. Synchronous adapters can perform the same write directly.
function singleWrite<T>(
  fw: ReactiveFramework,
  signal: Signal<T>,
  immediate: boolean,
) {
  return immediate
    ? signal.write
    : (value: T) => fw.withBatch(() => signal.write(value));
}

function settleAttachments(fw: ReactiveFramework, native: boolean) {
  if (native) fw.flushCleanup?.();
  else fw.withBatch(() => {});
}

function readers(mode: "move" | "hide and show", native = false): GraphCase {
  return {
    name: mode === "move" ? "moveBetweenEffects" : "hideAndShow",
    iterations: 1000,
    build(fw, tick) {
      const input = fw.signal(1);
      const visible = fw.signal(true);
      const show = singleWrite(fw, visible, native);
      const derived = fw.computed((ctx) => {
        tick?.("derived");
        return input.read(ctx) * 2;
      });
      let last = 0;
      fw.effect((ctx) => {
        tick?.("reader");
        if (visible.read(ctx)) last = derived.read(ctx);
      });
      if (mode === "move")
        fw.effect((ctx) => {
          tick?.("reader");
          if (!visible.read(ctx)) last = -derived.read(ctx);
        });
      return {
        run(round) {
          if (mode === "move") show(round % 2 === 0);
          else {
            show(false);
            show(true);
          }
          return last;
        },
        expected: (round) => (mode === "move" && round % 2 === 1 ? -2 : 2),
      };
    },
  };
}

function disposableCase(
  name: string,
  iterations: number,
  build: (fw: ReactiveFramework, observe: Observe, tick?: Tick) => Operation,
): GraphCase {
  return {
    name,
    iterations,
    build(fw, tick) {
      return fw.effectWithDispose
        ? build(fw, fw.effectWithDispose.bind(fw), tick)
        : { skip: "individual effect disposal unavailable" };
    },
  };
}

function replace(
  order: "dispose first" | "create first",
  direct = false,
  native = false,
): GraphCase {
  return disposableCase(
    (direct ? "replaceSubscription " : "replaceEffect ") + order,
    500,
    (fw, observe, tick) => {
      const input = fw.signal(1);
      const derived = fw.computed((ctx) => {
        tick?.("derived");
        return 2 * input.read(ctx);
      });
      let last = 0;
      function create(round: number) {
        if (direct) {
          return subscribe(fw, derived, (value) => {
            tick?.("reader");
            last = value + round;
          });
        }
        return observe((ctx) => {
          tick?.("reader");
          last = derived.read(ctx) + round;
        });
      }
      let dispose = create(0);
      return {
        run(round) {
          if (order === "dispose first") {
            dispose();
            dispose = create(round);
            settleAttachments(fw, native);
          } else {
            const next = create(round);
            settleAttachments(fw, native);
            dispose();
            dispose = next;
          }
          return last;
        },
        expected: (round) => 2 + round,
        dispose: () => dispose(),
      };
    },
  );
}

function churn(
  count: number,
  order: "write before dispose" | "write after dispose",
  direct = false,
  native = false,
): GraphCase {
  const live = order === "write before dispose";
  return disposableCase(
    (direct ? "subscriptionChurn " : "effectChurn ") + order + " " + count,
    Math.max(2, 2000 / count),
    (fw, observe, tick) => {
      const input = fw.signal(0);
      const write = singleWrite(fw, input, native);
      const shared = fw.computed((ctx) => {
        tick?.("shared");
        return 2 * input.read(ctx);
      });
      let last = -1;
      return {
        run(round) {
          const disposers = Array.from({ length: count }, () => {
            if (direct) {
              return subscribe(fw, shared, (value) => {
                tick?.("reader");
                last = value;
              });
            }
            return observe((ctx) => {
              tick?.("reader");
              last = shared.read(ctx);
            });
          });
          settleAttachments(fw, native);
          if (live) write(round);
          for (const dispose of disposers) dispose();
          if (!live) write(round);
          return last;
        },
        expected: (round) => 2 * (live ? round : round - 1),
      };
    },
  );
}

function writesAfterChurn(count: number, native = false): GraphCase {
  return {
    name: "writesAfterChurn " + count,
    iterations: 1000,
    build(fw, tick) {
      const observe = fw.effectWithDispose?.bind(fw);
      if (count > 0 && !observe)
        return { skip: "individual effect disposal unavailable" };
      const input = fw.signal(0);
      const write = singleWrite(fw, input, native);
      const shared = fw.computed((ctx) => {
        tick?.("shared");
        return 2 * input.read(ctx);
      });
      let last = 0;
      let mounted = 0;
      const onValue = (value: number) => {
        tick?.("reader");
        last = value;
        mounted++;
      };
      const disposers = observe
        ? Array.from({ length: count }, () =>
            native
              ? subscribe(fw, shared, onValue)
              : observe((ctx) => onValue(shared.read(ctx))),
          )
        : [];
      return {
        prepare() {
          if (mounted !== count)
            throw new Error(
              fw.name +
                ": expected " +
                count +
                " mounted effects, got " +
                mounted,
            );
          for (const dispose of disposers.splice(0)) dispose();
        },
        run(round) {
          write(round);
          return last;
        },
        expected: () => 0,
      };
    },
  };
}

type OneTimeReadControl = {
  observation: "effect" | "subscription";
  write: "batched" | "immediate";
};

function unobserved(
  count: number,
  readOnce = false,
  control?: OneTimeReadControl,
): GraphCase {
  return {
    name: control
      ? `oneTimeRead ${count} ${control.observation} ${control.write}`
      : (readOnce ? "readOnceThenWrite " : "unobservedComputed ") + count,
    iterations: control ? 2000 : Math.max(4, Math.floor(2000 / count)),
    build(fw, tick) {
      const input = fw.signal(0);
      const observed = fw.computed((ctx) => {
        tick?.("observed");
        return input.read(ctx) * 2;
      });
      let last = 0;
      let stop: Disposer | undefined;
      if (control?.observation === "subscription") {
        if (!canSubscribe(fw, observed))
          return { skip: "value subscription unavailable" };
        stop = subscribe(fw, observed, (value) => {
          tick?.("reader");
          last = value;
        });
      } else {
        fw.effect((ctx) => {
          tick?.("reader");
          last = observed.read(ctx);
        });
      }
      const unobserved = Array.from({ length: count }, () =>
        fw.computed((ctx) => {
          tick?.("unobserved");
          return 2 * input.read(ctx);
        }),
      );
      for (const node of unobserved) {
        if (readOnce && node.readOnce) node.readOnce();
        else node.read();
      }
      return {
        run:
          control?.write === "immediate"
            ? (round) => {
                input.write(round);
                return last;
              }
            : (round) => {
                fw.withBatch(() => input.write(round));
                return last;
              },
        expected: (round) => 2 * round,
        checkAfterWrites(round) {
          for (const node of unobserved) {
            const value =
              readOnce && node.readOnce ? node.readOnce() : node.read();
            if (value !== 2 * round)
              throw new Error(fw.name + ": stale previously unread computed");
          }
        },
        // Keep the unread computeds reachable throughout the writes.
        dispose: () => {
          stop?.();
          unobserved.length = 0;
        },
      };
    },
  };
}

function reorder(count: number, native = false): GraphCase {
  return {
    name: "reorder " + count,
    iterations: Math.max(4, Math.floor(2000 / count)),
    build(fw, tick) {
      const items = Array.from({ length: count }, (_, i) =>
        fw.computed(() => {
          tick?.("item");
          return i;
        }),
      );
      const reversed = [...items].reverse();
      const order = fw.signal(items);
      const write = singleWrite(fw, order, native);
      const list = fw.computed((ctx) => {
        tick?.("list");
        return order.read(ctx).map((item) => item.read(ctx));
      });
      let first = 0;
      const onList = (items: number[]) => {
        tick?.("reader");
        first = items[0];
      };
      const stop = native ? subscribe(fw, list, onList) : undefined;
      if (!native) fw.effect((ctx) => onList(list.read(ctx)));
      return {
        run(round) {
          write(round % 2 ? reversed : items);
          return first;
        },
        expected: (round) => (round % 2 ? count - 1 : 0),
        dispose: stop,
      };
    },
  };
}

function writes(
  count: number,
  mode: "repeatedBatchWrites" | "writesThenRead",
  native = false,
): GraphCase {
  const observed = mode === "repeatedBatchWrites";
  return {
    name: mode + " " + count,
    iterations: Math.max(4, Math.floor(4000 / count)),
    build(fw, tick) {
      if (observed && fw.singleWritePerBatch)
        return { skip: "conflicting writes in one batch unsupported" };
      const input = fw.signal(0);
      const write = singleWrite(fw, input, native);
      const derived = fw.computed((ctx) => {
        tick?.("derived");
        return 2 * input.read(ctx);
      });
      let last = 0;
      let stop: Disposer | undefined;
      if (observed) {
        const onValue = (value: number) => {
          tick?.("reader");
          last = value;
        };
        if (native) stop = subscribe(fw, derived, onValue);
        else fw.effect((ctx) => onValue(derived.read(ctx)));
      } else last = derived.read();
      let next = 0;
      return {
        run() {
          if (observed)
            fw.withBatch(() => {
              for (let i = 0; i < count; i++) input.write(++next);
            });
          else {
            for (let i = 0; i < count; i++) write(++next);
            last = derived.read();
          }
          return last;
        },
        expected: (round) => 2 * count * round,
        dispose: stop,
      };
    },
  };
}

type ProjectionMode = "rare" | "always" | "rare + local" | "stable + local";

type ProjectionObservation =
  | "effects"
  | "observed projection"
  | "value subscriptions"
  | "owned field"
  | "native";
function projection(
  readers: number,
  mode: ProjectionMode,
  observation: ProjectionObservation = "effects",
): GraphCase {
  return {
    name: [
      "projectedField",
      ...(observation === "effects" ? [] : [observation]),
      mode,
      readers,
    ].join(" "),
    iterations: 80,
    checkSteps: 40,
    build(fw, tick) {
      let record: Record<string, number> = Object.fromEntries(
        Array.from({ length: 50 }, (_, i) => ["g" + i, 0]),
      );
      const input = fw.signal(record);
      const write = singleWrite(fw, input, observation === "native");
      const select = (ctx?: ReadContext) => {
        tick?.("projection");
        return input.read(ctx).g0;
      };
      if (observation === "owned field" && !fw.projectField)
        return { skip: "owned field projection unavailable" };
      const projected =
        observation === "owned field" && fw.projectField
          ? fw.projectField(select)
          : fw.computed(select);
      if (
        (observation === "observed projection" ||
          observation === "value subscriptions") &&
        !canSubscribe(fw, projected)
      ) {
        return { skip: "removable value subscription unavailable" };
      }
      const disposers: Disposer[] = [];
      if (observation === "observed projection") {
        disposers.push(subscribe(fw, projected, () => {}));
      }
      const withLocal = mode.endsWith("+ local");
      if (observation === "native" && withLocal && projected.keepEager)
        disposers.push(projected.keepEager());
      const local = Array.from({ length: withLocal ? readers : 0 }, () =>
        fw.signal(0),
      );
      const localWrites = local.map((signal) =>
        singleWrite(fw, signal, observation === "native"),
      );
      const values = Array<number>(readers).fill(0);
      let total = 0,
        writes = 0;
      for (let i = 0; i < readers; i++) {
        const update = (value: number) => {
          tick?.("reader");
          total += value - values[i];
          values[i] = value;
        };
        if (
          observation === "value subscriptions" ||
          (observation === "native" && !withLocal)
        ) {
          disposers.push(subscribe(fw, projected, update));
        } else {
          fw.effect((ctx) =>
            update((withLocal ? local[i].read(ctx) : 0) + projected.read(ctx)),
          );
        }
      }
      return {
        dispose() {
          for (const stop of disposers) stop();
        },
        run(round) {
          if (withLocal && round % 2 === 0) {
            const i = (round / 2 - 1) % readers;
            localWrites[i](local[i].read() + 1);
          } else {
            writes++;
            const change =
              mode === "always" ||
              (mode !== "stable + local" && writes % 20 === 0);
            const field = change ? "g0" : "g" + (1 + (writes % 49));
            record = { ...record, [field]: record[field] + 1 };
            write(record);
          }
          return total;
        },
        expected(round) {
          const sources = withLocal ? Math.ceil(round / 2) : round;
          const changes =
            mode === "always"
              ? sources
              : mode === "stable + local"
                ? 0
                : Math.floor(sources / 20);
          return changes * readers + (withLocal ? Math.floor(round / 2) : 0);
        },
      };
    },
  };
}

export const responseBatch: GraphCase = {
  name: "batchDistinctSources 256",
  iterations: 256,
  readerRunsPerStep: 1,
  build(fw, tick) {
    const inputs = Array.from({ length: 256 }, (_, i) => fw.signal(i));
    let total = 0;
    fw.effect((ctx) => {
      tick?.("reader");
      let sum = 0;
      for (const input of inputs) sum += input.read(ctx);
      total = sum;
    });
    return {
      run(round) {
        fw.withBatch(() => {
          for (let i = 0; i < inputs.length; i++) inputs[i].write(round + i);
        });
        return total;
      },
      expected: (round) => 256 * round + (255 * 256) / 2,
    };
  },
};

function addedWorkloads(native: boolean): ReadonlyArray<GraphCase> {
  return [
    readers("move", native),
    replace("dispose first", native, native),
    replace("create first", native, native),
    readers("hide and show", native),
    ...[100, 10000].flatMap((n) => [
      churn(n, "write after dispose", native, native),
      churn(n, "write before dispose", native, native),
    ]),
    ...[0, 100, 10000].map((n) => writesAfterChurn(n, native)),
    ...[1, 100, 10000].map((n) =>
      unobserved(
        n,
        native,
        native
          ? { observation: "subscription", write: "immediate" }
          : undefined,
      ),
    ),
    ...[2, 100, 10000].map((n) => reorder(n, native)),
    ...[100, 10000].flatMap((n) => [
      writes(n, "repeatedBatchWrites", native),
      writes(n, "writesThenRead", native),
    ]),
    ...(["rare", "always", "rare + local", "stable + local"] as const).flatMap(
      (mode) =>
        [1, 10, 100, 1000].map((n) =>
          projection(n, mode, native ? "native" : "effects"),
        ),
    ),
    responseBatch,
  ];
}

export const graphCases = addedWorkloads(false);
// Each API implementation uses the same workload name and operation count.
export const idiomaticGraphCases: ReadonlyArray<GraphCase> = addedWorkloads(
  true,
).map((c, i) => ({
  ...c,
  name: graphCases[i].name,
  iterations: graphCases[i].iterations,
  build(fw: ReactiveFramework, tick?: Tick) {
    // These workloads increment numbers, alternate booleans or arrays, and
    // replace records. Every write differs from the previous value.
    const runtime = fw.signalForDistinctWrites
      ? { ...fw, signal: fw.signalForDistinctWrites }
      : fw;
    return c.build(runtime, tick);
  },
}));

/** Alternative public APIs for the same application actions. Report each strategy separately. */
export const apiGraphCases: ReadonlyArray<GraphCase> = [
  replace("dispose first", true),
  replace("create first", true),
  ...[100, 10000].flatMap((n) => [
    churn(n, "write after dispose", true),
    churn(n, "write before dispose", true),
  ]),
  ...[1, 100, 10000].map((n) => unobserved(n, true)),
  ...(["rare", "always", "rare + local", "stable + local"] as const).flatMap(
    (mode) =>
      [1, 10, 100, 1000].map((n) => projection(n, mode, "observed projection")),
  ),
  ...(["rare", "always"] as const).flatMap((mode) =>
    [1, 10, 100, 1000].map((n) => projection(n, mode, "value subscriptions")),
  ),
];

export const ownedFieldCases: ReadonlyArray<GraphCase> = (
  ["rare", "always", "rare + local", "stable + local"] as const
).flatMap((mode) =>
  [1, 10, 100, 1000].map((n) => projection(n, mode, "owned field")),
);

export const oneTimeReadControls: ReadonlyArray<GraphCase> = [0, 10000].flatMap(
  (count) =>
    (["effect", "subscription"] as const).flatMap((observation) =>
      (["batched", "immediate"] as const).map((write) =>
        unobserved(count, true, { observation, write }),
      ),
    ),
);
