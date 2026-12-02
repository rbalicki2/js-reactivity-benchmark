import {
  computed,
  read,
  setSignal,
  signal,
  stabilize,
  type Signal,
} from "../vendor/r3";
import type { ReactiveFramework } from "../util/reactiveFramework";

let batchDepth = 0;

export const r3Framework: ReactiveFramework = {
  name: "r3",
  signal(initial) {
    const node = signal(initial);
    return {
      read: () => read(node),
      write(value) {
        setSignal(node, value);
        if (!batchDepth) stabilize();
      },
    };
  },
  computed(fn) {
    const node = computed(fn);
    return { read: () => read(node) };
  },
  projectField<T>(select: () => T) {
    let field: Signal<T> | undefined;
    // The owner computes immediately. Its first result initializes the child signal.
    const owner = computed(() => {
      const value = select();
      if (field) setSignal(field, value);
      return value;
    });
    field = signal(read(owner), owner);
    const child = field;
    return { read: () => read(child) };
  },
  effect(fn) {
    computed(fn);
  },
  withBatch(fn) {
    batchDepth++;
    try {
      fn();
    } finally {
      if (--batchDepth === 0) stabilize();
    }
  },
  withBuild: (fn) => fn(),
  cleanup: stabilize,
};
