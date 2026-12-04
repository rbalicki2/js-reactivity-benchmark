import {
  computed,
  effect,
  EffectScope,
  effectScope,
  shallowRef,
} from "@vue/reactivity";
import { ReactiveFramework } from "../../util/reactiveFramework";

let scheduled: Array<() => void> = [];
let scope: EffectScope | null = null;
export const vueReactivityFramework: ReactiveFramework = {
  name: "Vue",
  signal: (initial) => {
    const data = shallowRef(initial);
    return {
      read: () => data.value as any,
      write: (v) => (data.value = v as any),
    };
  },
  computed: (fn) => {
    const c = computed(fn);
    return {
      read: () => c.value,
    };
  },
  effect(fn) { scheduleEffect(fn); },
  effectWithDispose: scheduleEffect,
  withBatch: (fn) => {
    fn();
    flushEffects();
  },
  withBuild: (fn) => {
    scope = effectScope();
    return scope.run(fn)!;
  },
  cleanup: () => {
    scope!.stop();
    scope = null;
  },
};

function flushEffects() {
  while (scheduled.length) {
    scheduled.pop()!();
  }
}

function scheduleEffect(fn: () => void) {
  let queued = false;
  function run() {
    queued = false;
    runner();
  }
  const runner = effect(fn, {
    scheduler() {
      if (queued) return;
      queued = true;
      scheduled.push(run);
    },
  });
  return () => {
    runner.effect.stop();
    if (queued) scheduled = scheduled.filter((job) => job !== run);
  };
}
