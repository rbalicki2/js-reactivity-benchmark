// pico-js at the commit run.sh names. The build resolves `pico-js` to that commit's src/index.ts.
// Each subscription is a retain of the node whose onChange is the component's render, called with the node's value, as useSyncExternalStore's onStoreChange followed by getSnapshot does, and the node's first subscription makes it eager. The flush calls the onChange of each retain only when the node's value changed. One startWriteBatch and endWriteBatch per event, flushed by the endWriteBatch after the event's handler returns. Each unsubscription releases its retain, and the last one makes the node lazy first.
// The driver's first read of a node retains it, and deleteRecord releases a node the driver retained. Any other resolver node is held only by the nodes that read it. collectGarbage collects the module's collector with no budget, so a resolver node that nothing retains or reads any more stays computed until the next collectGarbage, and is computed again on a read after it.
// A selector is created EAGER and behaves eagerly while it is retained. A node's first subscription collects the selectors its dependency graph reaches and retains each one that no other subscribed node reached, and the last such unsubscription releases it, so the selectors of a retained screen that no mounted component reads are lazy. Mount and unmount run after the event's batch has flushed, for every engine.
import {
  createDerivedNode,
  createSourceNode,
  readDerived,
  readDerivedNode,
  readSource,
  releaseRetain,
  retainDerivedNode,
  disposeAll,
  disposeNext,
  disposeOlderThanUpdates,
  scheduler,
  endWriteBatch,
  startWriteBatch,
  writeSource as writeSourceNode,
  type DerivedNode,
  type Retain,
  type SourceNode,
  engineCounters,
} from 'pico-js';

/** The engine's internal view of a node's derived dependency list, which its public type hides. */
type DerivedEdge = {
  readonly dependency: DerivedNode<unknown>;
  readonly nextDependency: DerivedEdge | undefined;
};

function firstDerivedDependency(
  node: DerivedNode<unknown>,
): DerivedEdge | undefined {
  return (
    node as unknown as {
      readonly firstDerivedDependency: DerivedEdge | undefined;
    }
  ).firstDerivedDependency;
}

declare const AUTO_COLLECT: boolean;
declare const SYNC_DISPOSE: boolean;
declare const COUNTING: boolean;

export const engineName = 'pico-js';
declare const SELECTORS_LAZY: boolean;
declare const SELECTORS_NOOP: boolean;
const noop = (): void => {};

export type Ctx = DerivedNode<unknown>;
export type Source<T> = SourceNode<T>;
export type Derived<T> = DerivedNode<T>;
/** Writes join the open batch, so a handler needs no batch object. */
export type Batch = undefined;

type Observed = {
  readonly node: Derived<unknown>;
  subscriptions: number;
  /** The selectors the node's dependency graph reached at its first subscription. The node itself is active while it has an observer. */
  eagerNodes: ReadonlyArray<Derived<unknown>>;
};
export type Subscription = {
  readonly observed: Observed;
  readonly retain: Retain<unknown>;
};

const observedNodes = new Map<Derived<unknown>, Observed>();
const selectorNodes = new WeakSet<Derived<unknown>>();
/** For each eager node, the number of subscribed nodes that are it or whose dependency graph reached it when they were first subscribed. */
const eagerReaders = new Map<Derived<unknown>, number>();
/** The retain that keeps each eager selector active. */
const selectorRetains = new Map<Derived<unknown>, Retain<unknown>>();
/** The retain the driver took on each node on its first read. A Map, so disposeDerived skips the lookup while the driver holds no retain, which is every scenario but S12. */
const driverRetains = new Map<Derived<unknown>, Retain<unknown>>();
// The bench disposes everything in collectGarbage with a scheduler that does nothing, unless AUTO_COLLECT leaves the default scheduler and makes collectGarbage a no-op.
// SYNC_DISPOSE makes the scheduler dispose synchronously at the end of each outermost operation, the immediate-cleanup baseline, and collectGarbage a no-op.
/**
 * The scheduler PICO_SCHED selects. today-in-event keeps the bench's no-op schedule and disposeAll in collectGarbage, inside the timed event at the scenario's cadence. Every other scheduler makes collectGarbage a no-op and disposes only at idle points (idlePoint), which the driver runs after each event's timed region and untimed cleanup:
 * - never: disposes nothing.
 * - every4, every16: idle time arrives at every k-th idle point, which drains the cleanup queue (disposeNext until false) if pico-js called schedule since the last drain. pico-js calls schedule again only after the queue empties and refills, so skipping schedule calls cannot model this.
 * - budget100, budget1000: at each idle point with a drain owed, at most B disposeNext calls; the rest carries to the next idle point.
 * - debounce: at an idle point with a drain owed, drains only if pico-js did not call schedule since the previous idle point.
 */
const SCHEDULERS = [
  'today-in-event',
  'never',
  'every4',
  'every16',
  'budget100',
  'budget1000',
  'debounce',
  'updates2',
] as const;
type SchedulerName = (typeof SCHEDULERS)[number];
const schedulerName = process.env.PICO_SCHED as SchedulerName;
if (!SCHEDULERS.includes(schedulerName)) {
  throw new Error(
    `PICO_SCHED must be one of ${SCHEDULERS.join(', ')}, found ${String(process.env.PICO_SCHED)}`,
  );
}
/** Whether pico-js called schedule and disposeNext has not returned false since. */
let drainOwed = false;
/** Whether pico-js called schedule since the previous idle point. */
let scheduledSinceIdlePoint = false;
const idleCounters = { idlePoints: 0, drains: 0, disposeNextCalls: 0 };
/** COUNTING builds under today-in-event: whether pico-js called schedule since the last collection, so the cleanup queue is non-empty. */
let collectOwed = false;
/** COUNTING builds under today-in-event: the collectGarbage calls and the cleanup-queue entries they popped. */
const collectCounters = { collects: 0, entries: 0 };

if (SYNC_DISPOSE) {
  scheduler.schedule = disposeAll;
} else if (!AUTO_COLLECT) {
  scheduler.schedule =
    schedulerName === 'today-in-event' && COUNTING
      ? () => {
          collectOwed = true;
        }
      : schedulerName === 'today-in-event' || schedulerName === 'never'
        ? () => {}
        : () => {
          drainOwed = true;
          scheduledSinceIdlePoint = true;
        };
}

/** Calls disposeNext at most `limit` times, and stops when it returns false. */
function disposeUpTo(limit: number): void {
  idleCounters.drains += 1;
  for (let calls = 0; calls < limit; calls++) {
    idleCounters.disposeNextCalls += 1;
    if (!disposeNext()) {
      drainOwed = false;
      return;
    }
  }
}

/** The idle-time action of the selected scheduler. The driver runs it after each event's timed region and untimed cleanup, outside the timed total. */
export function idlePoint(): void {
  idleCounters.idlePoints += 1;
  const scheduledSince = scheduledSinceIdlePoint;
  scheduledSinceIdlePoint = false;
  if (!drainOwed) {
    return;
  }
  switch (schedulerName) {
    case 'today-in-event':
    case 'never':
      return;
    case 'every4':
    case 'every16':
      if (idleCounters.idlePoints % (schedulerName === 'every4' ? 4 : 16) === 0) {
        disposeUpTo(Infinity);
      }
      return;
    case 'budget100':
      disposeUpTo(100);
      return;
    case 'budget1000':
      disposeUpTo(1000);
      return;
    case 'debounce':
      if (!scheduledSince) {
        disposeUpTo(Infinity);
      }
      return;
    case 'updates2':
      drainOwed = false;
      idleCounters.drains += 1;
      disposeOlderThanUpdates(2);
      return;
  }
}

/** Disposes what setup left unneeded, for every scheduler but today-in-event, whose collectGarbage after setup already did, so every scheduler starts the timed events from the same graph. */
export function disposeAfterSetup(): void {
  if (schedulerName !== 'today-in-event') {
    disposeAll();
    drainOwed = false;
    scheduledSinceIdlePoint = false;
  }
}

/** Disposes everything still on the cleanup queue, for the heap reading after the run. */
export function disposeEverything(): void {
  disposeAll();
}

/** The idle points, drains, and disposeNext calls of the run. */
export function idleCounts(): Record<string, number> {
  return { ...idleCounters };
}

export const createSource: <T>(value: T) => Source<T> = createSourceNode;

export function peekSource<T>(source: Source<T>): T {
  return (source as unknown as { readonly value: T }).value;
}

export { readDerived, readSource };

export function writeSource<T>(
  _batch: Batch,
  source: Source<T>,
  value: T,
): void {
  writeSourceNode(source, value);
}

export function createDerived<T>(
  computation: (ctx: Ctx, previous: T | undefined) => T,
): Derived<T> {
  return createDerivedNode(computation);
}

// A selector is created EAGER, so it behaves eagerly exactly while it is retained, which the subscriptions that reach it do.
export function createSelector<T>(
  computation: (ctx: Ctx, previous: T | undefined) => T,
): Derived<T> {
  // SELECTORS_LAZY creates each selector LAZY, retained the same way, for the EAGER-or-not comparison.
  const node = createDerivedNode(computation);
  selectorNodes.add(node as Derived<unknown>);
  return node;
}

export function pullDerived<T>(node: Derived<T>): T {
  const untyped = node as Derived<unknown>;
  let retain = driverRetains.get(untyped) as Retain<T> | undefined;
  if (retain === undefined) {
    retain = retainDerivedNode(node);
    driverRetains.set(untyped, retain as Retain<unknown>);
  }
  return readDerivedNode(node);
}

export function disposeDerived(_mutators: Batch, node: Derived<unknown>): void {
  if (driverRetains.size === 0) {
    return;
  }
  const retain = driverRetains.get(node);
  if (retain !== undefined) {
    driverRetains.delete(node);
    releaseRetain(retain);
  }
}

export function collectGarbage(): void {
  if (!AUTO_COLLECT && !SYNC_DISPOSE && schedulerName === 'today-in-event') {
    // A COUNTING build pops the same entries one disposeNext call at a time, which disposes what disposeAll disposes, and counts them.
    if (COUNTING && collectOwed) {
      collectOwed = false;
      collectCounters.collects += 1;
      let more = true;
      while (more) {
        collectCounters.entries += 1;
        more = disposeNext();
      }
    } else {
      if (COUNTING) collectCounters.collects += 1;
      disposeAll();
    }
  }
}

/** The collectGarbage calls and the cleanup-queue entries they popped, cumulative, in a COUNTING build under today-in-event. */
export function collectCounts(): Record<string, number> {
  return { ...collectCounters };
}

// try/finally as engine-alien.ts's runEvent and signals-core's batch have, so a handler that throws still closes the batch.
export function runEvent(handler: (batch: Batch) => void): void {
  startWriteBatch();
  try {
    handler(undefined);
  } finally {
    endWriteBatch();
  }
}

/** The selectors that `node`'s derived dependencies reach, each once. */
function reachedSelectors(node: Derived<unknown>): Array<Derived<unknown>> {
  const selectors: Array<Derived<unknown>> = [];
  const visited = new Set<Derived<unknown>>();
  const stack: Array<Derived<unknown>> = [node];
  for (;;) {
    const current = stack.pop();
    if (current === undefined) {
      return selectors;
    }
    let edge = firstDerivedDependency(current);
    while (edge !== undefined) {
      const dependency = edge.dependency;
      edge = edge.nextDependency;
      if (visited.has(dependency)) {
        continue;
      }
      visited.add(dependency);
      if (selectorNodes.has(dependency)) {
        selectors.push(dependency);
      }
      stack.push(dependency);
    }
  }
}

export function subscribe<T>(
  node: Derived<T>,
  render: (value: T) => void,
): Subscription {
  const untyped = node as Derived<unknown>;
  const retain: Retain<T> = retainDerivedNode(node, render);
  const existing = observedNodes.get(untyped);
  if (existing !== undefined) {
    existing.subscriptions += 1;
    render(readDerivedNode(node));
    return { observed: existing, retain: retain as Retain<unknown> };
  }
  const observed: Observed = {
    node: untyped,
    subscriptions: 1,
    eagerNodes: [],
  };
  observedNodes.set(untyped, observed);
  render(readDerivedNode(node));
  const eagerNodes = reachedSelectors(untyped);
  observed.eagerNodes = eagerNodes;
  const becomeEager = eagerNodes.filter((eagerNode) => {
    const readers = eagerReaders.get(eagerNode) ?? 0;
    eagerReaders.set(eagerNode, readers + 1);
    return readers === 0;
  });
  // A selector created EAGER behaves eagerly while it is retained.
  for (const eagerNode of becomeEager) {
    // SELECTORS_NOOP retains each selector with a no-op onChange, so a selector created LAZY behaves eagerly while retained.
    selectorRetains.set(
      eagerNode,
      SELECTORS_NOOP
        ? retainDerivedNode(eagerNode, noop)
        : retainDerivedNode(eagerNode),
    );
  }
  return { observed, retain: retain as Retain<unknown> };
}

export function unsubscribe(subscription: Subscription): void {
  const { observed, retain } = subscription;
  observed.subscriptions -= 1;
  if (observed.subscriptions === 0) {
    observedNodes.delete(observed.node);
    const becomeLazy = observed.eagerNodes.filter((eagerNode) => {
      const readers = (eagerReaders.get(eagerNode) ?? 1) - 1;
      if (readers === 0) {
        eagerReaders.delete(eagerNode);
        return true;
      }
      eagerReaders.set(eagerNode, readers);
      return false;
    });
    for (const eagerNode of becomeLazy) {
      releaseRetain(selectorRetains.get(eagerNode)!);
      selectorRetains.delete(eagerNode);
    }
  }
  releaseRetain(retain);
}

/** The engine's operation counters (verifications, recomputes, first computations) of a PICO_COUNT build. */
export function engineCounts(): Record<string, number> {
  return { ...engineCounters };
}
