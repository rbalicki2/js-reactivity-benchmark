/** Opaque to workloads. Only an adapter that requires an explicit caller inspects this argument. */
export type ReadContext = unknown;

/** interface for a reactive framework.
 *
 * Implement this interface to add a new reactive framework to the test and performance test suite.
 */
export interface ReactiveFramework {
  name: string;
  signal<T>(initialValue: T): Signal<T>;
  /** The workload guarantees each write differs from the preceding value. */
  signalForDistinctWrites?<T>(initialValue: T): Signal<T>;
  computed<T>(fn: (ctx?: ReadContext) => T): Computed<T>;
  /** A separately readable field updated by its projection owner. */
  projectField?<T>(select: (ctx?: ReadContext) => T): Computed<T>;
  effect(fn: (ctx?: ReadContext) => void): void;
  /** An effect the caller can remove independently of the build scope. */
  effectWithDispose?(fn: (ctx?: ReadContext) => void): () => void;
  /** Single writes and direct value subscriptions deliver their results synchronously. */
  readonly synchronousValueSubscriptions?: true;
  /** The adapter rejects distinct writes to one signal in the same batch. */
  readonly singleWritePerBatch?: true;
  withBatch<T>(fn: () => T): void;
  withBuild<T>(fn: () => T): T;
  /** Drain disposal scheduled by attaching or removing listeners. */
  flushCleanup?(): void;
  cleanup(): void;
}

export interface Signal<T> {
  read(ctx?: ReadContext): T;
  write(v: T): void;
}

export interface Computed<T> {
  read(ctx?: ReadContext): T;
  /** Read once outside a computation without requesting a persistent cache. */
  readOnce?(): T;
  /** Keep the projection eager while multiple-input effects read it. */
  keepEager?(): () => void;
  /** Deliver the current value on attachment, then each subsequent change. */
  subscribe?(listener: (value: T) => void): () => void;
}
