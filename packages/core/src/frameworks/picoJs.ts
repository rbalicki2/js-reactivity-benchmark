import {
  createDerivedNode,
  createSourceNode,
  disposeAll,
  endWriteBatch,
  readDerived,
  readDerivedOutsideComputation,
  readSource,
  releaseRetain,
  retainDerivedNode,
  scheduler,
  startWriteBatch,
  writeSource,
  type CallingNode,
  type Retain,
} from "@isograph/pico-js";
import type {
  ReactiveFramework,
  ReadContext,
  Signal,
} from "../util/reactiveFramework";

let batchDepth = 0;
let disposalScheduled = false;
const scopeRetains: Retain<unknown>[] = [];
const removableEffects = new Set<Retain<unknown>>();
const onChange = () => {};

scheduler.schedule = () => {
  disposalScheduled = true;
};

function collectIfScheduled() {
  if (disposalScheduled) {
    disposalScheduled = false;
    disposeAll();
  }
}

function retainEffect(fn: (ctx?: ReadContext) => void) {
  // A benchmark effect may return the last value it read. Its result must not
  // trigger a second notification after its body already ran during refresh.
  return retainDerivedNode(
    createDerivedNode((caller) => {
      fn(caller);
    }),
    onChange,
  );
}

function signalForDistinctWrites<T>(initial: T): Signal<T> {
  const source = createSourceNode(initial);
  return {
    read: (ctx) =>
      ctx === undefined ? source.value : readSource(ctx as CallingNode, source),
    write(next) {
      writeSource(source, next);
      if (batchDepth === 0) collectIfScheduled();
    },
  };
}

export const picoJsFramework: ReactiveFramework = {
  name: "pico-js",
  synchronousValueSubscriptions: true,
  signalForDistinctWrites,
  signal(initialValue) {
    const source = signalForDistinctWrites(initialValue);
    let last = initialValue;
    return {
      read: source.read,
      write(next) {
        if (next === last) return;
        last = next;
        source.write(next);
      },
    };
  },
  computed(fn) {
    const node = createDerivedNode(fn);
    let retain: Retain<unknown> | undefined;
    return {
      readOnce: () => readDerivedOutsideComputation(node),
      keepEager() {
        const handle = retainDerivedNode(node, onChange);
        return () => releaseRetain(handle);
      },
      subscribe(listener) {
        const handle = retainDerivedNode(node, listener);
        listener(readDerivedOutsideComputation(node));
        return () => releaseRetain(handle);
      },
      read(ctx) {
        if (ctx !== undefined) return readDerived(ctx as CallingNode, node);
        if (retain === undefined) {
          retain = retainDerivedNode(node);
          scopeRetains.push(retain);
        }
        return readDerivedOutsideComputation(node);
      },
    };
  },
  effect(fn) {
    scopeRetains.push(retainEffect(fn));
  },
  effectWithDispose(fn) {
    const retain = retainEffect(fn);
    removableEffects.add(retain);
    return () => {
      if (removableEffects.delete(retain)) releaseRetain(retain);
    };
  },
  withBatch(fn) {
    if (batchDepth++ === 0) startWriteBatch();
    try {
      fn();
    } finally {
      if (--batchDepth === 0) {
        endWriteBatch();
        collectIfScheduled();
      }
    }
  },
  withBuild: (fn) => fn(),
  flushCleanup: collectIfScheduled,
  cleanup() {
    for (const retain of scopeRetains) releaseRetain(retain);
    scopeRetains.length = 0;
    for (const retain of removableEffects) releaseRetain(retain);
    removableEffects.clear();
    collectIfScheduled();
  },
};
