// Preact Signals (@preact/signals-core 1.14.5). A component is an effect that reads the computed, which is how signals-core binds a store to a view. One batch per event. Unmount disposes the effect, and a computed with no subscriber is dropped when deleteRecord removes its record.
import {
  batch,
  computed,
  effect,
  signal,
  type ReadonlySignal,
  type Signal,
} from '@preact/signals-core';

export const engineName = 'preact-signals';
export type Ctx = undefined;
export type Source<T> = Signal<T>;
export type Derived<T> = ReadonlySignal<T>;
export type Batch = undefined;
export type Subscription = () => void;

export function createSource<T>(value: T): Source<T> {
  return signal(value);
}

export function peekSource<T>(source: Source<T>): T {
  return source.peek();
}

export function readSource<T>(_ctx: Ctx, source: Source<T>): T {
  return source.value;
}

export function writeSource<T>(
  _batch: Batch,
  source: Source<T>,
  value: T,
): void {
  source.value = value;
}

// signals-core calls the computation with no argument, so the closure keeps the previous value.
export function createDerived<T>(
  computation: (ctx: Ctx, previous: T | undefined) => T,
): Derived<T> {
  let previous: T | undefined;
  return computed(() => (previous = computation(undefined, previous)));
}

export const createSelector = createDerived;

export function readDerived<T>(_ctx: Ctx, node: Derived<T>): T {
  return node.value;
}

export function pullDerived<T>(node: Derived<T>): T {
  return node.value;
}

export function disposeDerived(_batch: Batch, _node: Derived<unknown>): void {}

/** signals-core unsubscribes a computed from its sources when it loses its last subscriber, so there is nothing to collect. */
export function collectGarbage(): void {}

/** IDLE_GC=1 makes each idle point one gc() call, which needs node --expose-gc. */
const idleGc = process.env.IDLE_GC === '1';
const gc = (globalThis as { gc?: () => void }).gc;
if (idleGc && gc === undefined) {
  throw new Error('IDLE_GC=1 needs node --expose-gc');
}

/** The idle-time action: one gc() call under IDLE_GC=1, else nothing. The driver runs it after each event's timed region and untimed cleanup, outside the timed total. */
export function idlePoint(): void {
  if (idleGc) {
    gc!();
  }
}

/** Nothing to dispose after setup. */
export function disposeAfterSetup(): void {}

/** Nothing to dispose before the heap reading after the run. */
export function disposeEverything(): void {}

// batch calls the handler with no argument, which is the undefined Batch, so the handler goes to batch with no wrapper closure.
export function runEvent(handler: (batch: Batch) => void): void {
  batch(handler as () => void);
}

export function subscribe<T>(
  node: Derived<T>,
  render: (value: T) => void,
): Subscription {
  return effect(() => {
    render(node.value);
  });
}

export function unsubscribe(subscription: Subscription): void {
  subscription();
}
