// One process runs one scenario at one size under one engine and prints one JSON object.
// usage: node driver.mjs <scenario> <size> <seed> <timed|counting> [depth, for S12]
import {
  constants as perfConstants,
  createHistogram,
  PerformanceObserver,
  performance,
  type PerformanceEntry,
} from 'node:perf_hooks';
import v8 from 'node:v8';
import * as E from 'engine';
import {
  App,
  COLD_EVENTS,
  pullThread,
  recursionChain,
  SCENARIOS,
  type Size,
} from './app';
import { counters, storeCounts } from './model';

type Mode = 'timed' | 'counting';

const [
  scenarioName = '',
  sizeArgument = '',
  seedArgument = '',
  modeArgument = '',
  depthArgument = '',
] = process.argv.slice(2);
const size = sizeArgument as Size;
const seed = Number(seedArgument);
const mode = modeArgument as Mode;

const gcEntries: Array<PerformanceEntry> = [];
const observer = new PerformanceObserver((list) => {
  gcEntries.push(...list.getEntries());
});
observer.observe({ entryTypes: ['gc'] });

function heapUsed(): number {
  return v8.getHeapStatistics().used_heap_size;
}

function nextTask(): Promise<void> {
  return new Promise((resolve) => setImmediate(resolve));
}

function summarize(values: ReadonlyArray<number>): {
  p50: number;
  p95: number;
  p99: number;
  max: number;
  mean: number;
} {
  const histogram = createHistogram();
  let sum = 0;
  for (const value of values) {
    histogram.record(Math.max(1, Math.round(value * 1e6)));
    sum += value;
  }
  return {
    p50: histogram.percentile(50) / 1e6,
    p95: histogram.percentile(95) / 1e6,
    p99: histogram.percentile(99) / 1e6,
    max: histogram.max / 1e6,
    mean: values.length === 0 ? 0 : sum / values.length,
  };
}

/** Kinds of `gc` entries, per perf_hooks.constants (Node 24: 1 minor, 4 major, 8 incremental, 16 weak callbacks). */
const GC_KIND_NAMES: Record<number, string> = {
  [perfConstants.NODE_PERFORMANCE_GC_MINOR]: 'minor',
  [perfConstants.NODE_PERFORMANCE_GC_MAJOR]: 'major',
  [perfConstants.NODE_PERFORMANCE_GC_INCREMENTAL]: 'incremental',
  [perfConstants.NODE_PERFORMANCE_GC_WEAKCB]: 'weakcb',
};
const GC_KINDS = ['minor', 'major', 'incremental', 'weakcb', 'other'] as const;
type GcKind = (typeof GC_KINDS)[number];

function gcKindOf(entry: PerformanceEntry): GcKind {
  return (GC_KIND_NAMES[
    (entry as unknown as { detail: { kind: number } }).detail.kind
  ] ?? 'other') as GcKind;
}

/** `gc()` of node --expose-gc, or undefined without the flag. */
const forceGc = (globalThis as { gc?: () => void }).gc;
/** GC_PROBE_EVENT=<index> calls gc() inside that event's timed region, to check which event the driver attributes the collection to. */
const gcProbeEvent =
  process.env.GC_PROBE_EVENT === undefined
    ? -1
    : Number(process.env.GC_PROBE_EVENT);
if (gcProbeEvent !== -1 && forceGc === undefined) {
  throw new Error('GC_PROBE_EVENT needs node --expose-gc');
}

async function runRecursion(): Promise<void> {
  const depth = Number(depthArgument);
  const app = new App(seed, size);
  const root = recursionChain(app, depth, E.runEvent);
  await nextTask();
  const start = performance.now();
  let outcome: { pass: boolean; error: string | undefined; value: unknown };
  try {
    const value = pullThread(app, root, E.pullDerived);
    outcome = { pass: true, error: undefined, value };
  } catch (error: unknown) {
    outcome = {
      pass: false,
      error:
        error instanceof Error
          ? `${error.name}: ${error.message}`
          : String(error),
      value: undefined,
    };
  }
  const ms = performance.now() - start;
  const result = outcome.value as
    | { kind?: string; value?: unknown }
    | undefined;
  process.stdout.write(
    `${JSON.stringify({
      scenario: 'S12',
      size,
      depth,
      seed,
      mode,
      engine: E.engineName,
      pass: outcome.pass && result?.kind === 'Ok' && result.value === depth,
      error: outcome.error,
      resultKind: result?.kind,
      ms,
    })}\n`,
  );
}

async function runScenario(): Promise<void> {
  const scenario = SCENARIOS.find(
    (candidate) => candidate.name === scenarioName,
  );
  if (scenario === undefined) {
    throw new Error(`Unknown scenario ${scenarioName}`);
  }
  const app = new App(seed, size);
  const setupStart = performance.now();
  scenario.setup(app, E.runEvent);
  E.collectGarbage();
  E.disposeAfterSetup();
  const setupMs = performance.now() - setupStart;
  const count = scenario.events;
  const cadence = scenario.collect;
  const collectsAfter = (index: number): boolean => {
    switch (cadence.kind) {
      case 'EveryEvents':
        return (index + 1) % cadence.events === 0;
      case 'Never':
        return false;
    }
  };
  const starts = new Float64Array(count);
  const ends = new Float64Array(count);
  const writes = new Float64Array(count);
  const pulls = new Float64Array(count);
  const collects = new Float64Array(count);
  const allocated = new Float64Array(count);
  const idleStarts = new Float64Array(count);
  const idleEnds = new Float64Array(count);
  const labels: Array<string> = [];
  const counted: Array<typeof counters> = [];
  // A counting run of an engine with collectCounts (pico-js under today-in-event): what the collectGarbage inside each timed event popped off the cleanup queue.
  const collectCountsOf =
    mode === 'counting' && 'collectCounts' in E
      ? (E as unknown as { collectCounts: () => Record<string, number> }).collectCounts
      : undefined;
  const timedCollect = { collects: 0, entries: 0, warmCollects: 0, warmEntries: 0, maxEntries: 0 };
  for (let index = 0; index < count; index++) {
    const prepared = scenario.next(app, index, E.runEvent);
    await nextTask();
    const collectBefore = collectCountsOf?.();
    const before = { ...counters };
    const heapBefore = heapUsed();
    const t0 = performance.now();
    let t1 = t0;
    E.runEvent((batch) => {
      prepared.write(batch);
      t1 = performance.now();
    });
    prepared.after?.();
    if (index === gcProbeEvent) {
      forceGc!();
    }
    const t2 = performance.now();
    const collected = collectsAfter(index);
    if (collected) {
      E.collectGarbage();
    }
    const t3 = performance.now();
    const heapAfter = heapUsed();
    if (collectBefore !== undefined) {
      const collectAfter = collectCountsOf!();
      const collects = (collectAfter.collects as number) - (collectBefore.collects as number);
      const entries = (collectAfter.entries as number) - (collectBefore.entries as number);
      timedCollect.collects += collects;
      timedCollect.entries += entries;
      if (index >= COLD_EVENTS) {
        timedCollect.warmCollects += collects;
        timedCollect.warmEntries += entries;
      }
      timedCollect.maxEntries = Math.max(timedCollect.maxEntries, entries);
    }
    starts[index] = t0;
    ends[index] = t3;
    writes[index] = t1 - t0;
    pulls[index] = t2 - t1;
    collects[index] = t3 - t2;
    allocated[index] = heapAfter - heapBefore;
    labels.push(prepared.label);
    if (mode === 'counting') {
      counted.push({
        computations: counters.computations - before.computations,
        notifications: counters.notifications - before.notifications,
        renders: counters.renders - before.renders,
        writes: counters.writes - before.writes,
        skippedWrites: counters.skippedWrites - before.skippedWrites,
        resolverThrows: counters.resolverThrows - before.resolverThrows,
      });
    }
    prepared.cleanup?.();
    if (collected && prepared.cleanup !== undefined) {
      E.collectGarbage();
    }
    // The idle point: the gap after the event's timed region and untimed cleanup, before the next event.
    const i0 = performance.now();
    E.idlePoint();
    idleStarts[index] = i0;
    idleEnds[index] = performance.now();
  }
  const heapBeforeFinalCollect = heapUsed();
  const finalCollectStart = performance.now();
  E.collectGarbage();
  const finalCollectMs = performance.now() - finalCollectStart;
  await nextTask();
  await new Promise((resolve) => setTimeout(resolve, 50));
  gcEntries.push(...observer.takeRecords());
  observer.disconnect();

  // GC entries that overlap each event; an event with none has an exact allocation count.
  const gcMs = new Float64Array(count);
  const gcCount = new Uint32Array(count);
  const gcByKind: Record<string, { count: number; ms: number }> = {};
  const sorted = [...gcEntries].sort((a, b) => a.startTime - b.startTime);
  let cursor = 0;
  for (let index = 0; index < count; index++) {
    const start = starts[index] as number;
    const end = ends[index] as number;
    while (
      cursor < sorted.length &&
      (sorted[cursor] as PerformanceEntry).startTime +
        (sorted[cursor] as PerformanceEntry).duration <
        start
    ) {
      cursor++;
    }
    for (let j = cursor; j < sorted.length; j++) {
      const entry = sorted[j] as PerformanceEntry;
      if (entry.startTime > end) break;
      const overlap =
        Math.min(end, entry.startTime + entry.duration) -
        Math.max(start, entry.startTime);
      if (overlap < 0) continue;
      gcMs[index] = (gcMs[index] as number) + overlap;
      gcCount[index] = (gcCount[index] as number) + 1;
      if (index >= COLD_EVENTS) {
        const kind =
          GC_KIND_NAMES[
            (entry as unknown as { detail: { kind: number } }).detail.kind
          ] ?? 'other';
        const bucket = (gcByKind[kind] ??= { count: 0, ms: 0 });
        bucket.count++;
        bucket.ms += overlap;
      }
    }
  }

  /** GC milliseconds by kind that overlap [start, end]. */
  const gcInWindow = (start: number, end: number): Record<GcKind, number> => {
    const out = Object.fromEntries(GC_KINDS.map((kind) => [kind, 0])) as Record<
      GcKind,
      number
    >;
    for (const entry of sorted) {
      const overlap =
        Math.min(end, entry.startTime + entry.duration) -
        Math.max(start, entry.startTime);
      if (overlap > 0) out[gcKindOf(entry)] += overlap;
    }
    return out;
  };
  const eventGc = Array.from(starts, (start, index) =>
    gcInWindow(start, ends[index] as number),
  );
  const idleGc = Array.from(idleStarts, (start, index) =>
    gcInWindow(start, idleEnds[index] as number),
  );
  const idleMs = Array.from(idleStarts, (start, index) => (idleEnds[index] as number) - start);
  /** Mean GC milliseconds by kind per warm event, and their sum. */
  const meanGc = (perEvent: ReadonlyArray<Record<GcKind, number>>) => {
    const warmEvents = perEvent.slice(Math.min(COLD_EVENTS, count));
    const out: Record<string, number> = {};
    for (const kind of GC_KINDS)
      out[kind] =
        warmEvents.reduce((sum, value) => sum + value[kind], 0) /
        Math.max(1, warmEvents.length);
    out.total = GC_KINDS.reduce((sum, kind) => sum + (out[kind] as number), 0);
    return out;
  };
  const warmFrom = Math.min(COLD_EVENTS, count);
  const warmSpan =
    count > warmFrom
      ? gcInWindow(starts[warmFrom] as number, idleEnds[count - 1] as number)
      : gcInWindow(0, -1);
  const gcProbe =
    gcProbeEvent === -1
      ? undefined
      : {
          index: gcProbeEvent,
          event: eventGc[gcProbeEvent],
          idle: idleGc[gcProbeEvent],
          otherEventsMajorMs: eventGc.reduce(
            (sum, value, index) =>
              index === gcProbeEvent ? sum : sum + value.major,
            0,
          ),
          forcedEntries: sorted
            .filter(
              (entry) =>
                ((entry as unknown as { detail: { flags: number } }).detail
                  .flags &
                  perfConstants.NODE_PERFORMANCE_GC_FLAGS_FORCED) !==
                0,
            )
            .map((entry) => ({
              startTime: entry.startTime,
              duration: entry.duration,
              eventStart: starts[gcProbeEvent],
              eventEnd: ends[gcProbeEvent],
            })),
        };

  const totals = Array.from(
    writes,
    (write, index) =>
      write + (pulls[index] as number) + (collects[index] as number),
  );
  const windowStart = Math.min(COLD_EVENTS, count);
  const window = (
    values: ArrayLike<number>,
    from: number,
    to: number,
    keep: (index: number) => boolean = () => true,
  ): Array<number> => {
    const out: Array<number> = [];
    for (let index = from; index < to; index++)
      if (keep(index)) out.push(values[index] as number);
    return out;
  };
  const describe = (
    keep: (index: number) => boolean,
    from = windowStart,
    to = count,
  ) => {
    const total = window(totals, from, to, keep);
    const gcFree = window(
      allocated,
      from,
      to,
      (index) => keep(index) && gcCount[index] === 0,
    );
    const gc = window(gcMs, from, to, keep);
    return {
      events: total.length,
      total: summarize(total),
      write: summarize(window(writes, from, to, keep)),
      pull: summarize(window(pulls, from, to, keep)),
      collect: summarize(window(collects, from, to, keep)),
      over16ms:
        total.filter((value) => value > 16.7).length /
        Math.max(1, total.length),
      over50ms:
        total.filter((value) => value > 50).length / Math.max(1, total.length),
      gcMsPerEvent: gc.reduce((a, b) => a + b, 0) / Math.max(1, gc.length),
      eventsWithGc: gc.filter((value) => value > 0).length,
      allocatedBytesPerEvent: {
        events: gcFree.length,
        mean: gcFree.reduce((a, b) => a + b, 0) / Math.max(1, gcFree.length),
        median:
          [...gcFree].sort((a, b) => a - b)[Math.floor(gcFree.length / 2)] ??
          null,
      },
    };
  };

  const byLabel: Record<string, ReturnType<typeof describe>> = {};
  for (const label of new Set(labels)) {
    byLabel[label] = describe((index) => labels[index] === label);
  }
  let counts: Record<string, unknown> | undefined;
  if (mode === 'counting') {
    const mean = (from: number, to: number) => {
      const keys = Object.keys(counters) as Array<keyof typeof counters>;
      const out: Record<string, number> = {};
      for (const name of keys) {
        let sum = 0;
        for (let index = from; index < to; index++)
          sum += (counted[index] as typeof counters)[name];
        out[name] = sum / Math.max(1, to - from);
      }
      return out;
    };
    const perLabel: Record<string, Record<string, number>> = {};
    for (const label of new Set(labels)) {
      const keys = Object.keys(counters) as Array<keyof typeof counters>;
      const out: Record<string, number> = {};
      let events = 0;
      for (let index = windowStart; index < count; index++) {
        if (labels[index] !== label) continue;
        events++;
        for (const name of keys)
          out[name] =
            (out[name] ?? 0) + (counted[index] as typeof counters)[name];
      }
      for (const name of keys)
        out[name] = (out[name] ?? 0) / Math.max(1, events);
      perLabel[label] = out;
    }
    counts = { cold: counted[0], warm: mean(windowStart, count), perLabel };
  }

  const report = {
      scenario: scenario.name,
      size,
      seed,
      mode,
      engine: E.engineName,
      setupMs,
      events: count,
      cold: {
        total: totals[0],
        write: writes[0],
        pull: pulls[0],
        collect: collects[0],
        gcMs: gcMs[0],
        allocatedBytes: gcCount[0] === 0 ? allocated[0] : null,
      },
      warm: describe(() => true),
      byLabel,
      counts,
      graph: storeCounts(app.store),
      processCounts: mode === 'counting' ? { ...counters } : undefined,
      engineCounts:
        mode === 'counting' && 'engineCounts' in E
          ? (E as unknown as { engineCounts: () => Record<string, number> }).engineCounts()
          : undefined,
      heapBeforeFinalCollect,
      finalCollectMs,
      heapUsedAtEnd: heapUsed(),
  };
  // Heap readings after the run, taken only under node --expose-gc, after heapUsedAtEnd: two gc() calls, then, after disposing everything the engine still holds for disposal, two more.
  let heapAfterGc: number | undefined;
  let heapAfterDisposeAllGc: number | undefined;
  if (forceGc !== undefined) {
    forceGc();
    forceGc();
    heapAfterGc = heapUsed();
    E.disposeEverything();
    forceGc();
    forceGc();
    heapAfterDisposeAllGc = heapUsed();
  }
  const warmIdle = idleMs.slice(warmFrom);
  process.stdout.write(
    `${JSON.stringify({
      ...report,
      idle: { ...summarize(warmIdle), totalMs: warmIdle.reduce((a, b) => a + b, 0) },
      eventPlusIdle: summarize(
        totals.slice(warmFrom).map((total, offset) => total + (idleMs[warmFrom + offset] as number)),
      ),
      gc: {
        eventMsPerWarmEvent: meanGc(eventGc),
        idleMsPerWarmEvent: meanGc(idleGc),
        // Every GC from the first warm event's start to the last idle point's end, also in untimed cleanup and between events, per warm event.
        warmSpanMsPerWarmEvent: Object.fromEntries(
          [...GC_KINDS, 'total' as const].map((kind) => [
            kind,
            (kind === 'total'
              ? GC_KINDS.reduce((sum, each) => sum + warmSpan[each], 0)
              : warmSpan[kind]) / Math.max(1, count - warmFrom),
          ]),
        ),
      },
      timedCollectCounts: collectCountsOf === undefined ? undefined : timedCollect,
      idleCounts:
        'idleCounts' in E
          ? (E as unknown as { idleCounts: () => Record<string, number> }).idleCounts()
          : undefined,
      gcProbe,
      heapAfterGc,
      heapAfterDisposeAllGc,
    })}\n`,
  );
}

if (scenarioName === 'S12') {
  await runRecursion();
} else {
  await runScenario();
}
