// alien-signals 3.2.1. A component is an effect that reads the computed, which is how alien-signals binds a store to a view. One startBatch and endBatch pair per event. Unmount stops the effect, and a computed with no subscriber is dropped when deleteRecord removes its record.
import { computed, effect, endBatch, signal, startBatch } from 'alien-signals';

export const engineName = 'alien-signals';
export type Ctx = undefined;
export type Source<T> = { (): T; (value: T): void };
export type Derived<T> = () => T;
export type Batch = undefined;
export type Subscription = () => void;

export function createSource<T>(value: T): Source<T> {
  return signal(value);
}

export function peekSource<T>(source: Source<T>): T {
  return source();
}

export function readSource<T>(_ctx: Ctx, source: Source<T>): T {
  return source();
}

export function writeSource<T>(
  _batch: Batch,
  source: Source<T>,
  value: T,
): void {
  source(value);
}

export function createDerived<T>(
  computation: (ctx: Ctx, previous: T | undefined) => T,
): Derived<T> {
  return computed((previous?: T) => computation(undefined, previous));
}

export const createSelector = createDerived;

export function readDerived<T>(_ctx: Ctx, node: Derived<T>): T {
  return node();
}

export function pullDerived<T>(node: Derived<T>): T {
  return node();
}

export function disposeDerived(_batch: Batch, _node: Derived<unknown>): void {}

/** alien-signals unlinks a computed when it loses its last subscriber, so there is nothing to collect. */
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

export function runEvent(handler: (batch: Batch) => void): void {
  startBatch();
  try {
    handler(undefined);
  } finally {
    endBatch();
  }
}

export function subscribe<T>(
  node: Derived<T>,
  render: (value: T) => void,
): Subscription {
  return effect(() => {
    render(node());
  });
}

export function unsubscribe(subscription: Subscription): void {
  subscription();
}
