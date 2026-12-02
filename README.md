# JS Reactivity Benchmark

This suite measures how JavaScript signals libraries create, read and update dependency graphs. It includes 20 workloads from the S.js, Kairo, CellX and Reactively benchmarks, plus 37 workloads for subscriptions, batching, dynamic dependencies and shared computed values.

## Libraries

The adapter suite runs Alien Signals, Angular Signals, Compostate, MobX, Pico, Preact Signals Core, Pota, r3, Reactively, S.js, SolidJS, Svelte, Tansu, Vue and x-reactivity. Both the Node runner and the browser use the same [adapter registry](packages/core/src/frameworksList.ts).

<!-- adapter:start -->
<!-- adapter:end -->

A second runner measures Alien Signals, Pico and Preact Signals Core through their native APIs on the same workloads. It reports paired timings separately because the adapter adds work to each read or write. [Native API choices](scripts/native/README.md)

<!-- native:start -->
<!-- native:end -->

## Run the benchmarks

Install the pinned dependencies with Node 24 and pnpm 10.29.3.

```sh
pnpm install --frozen-lockfile
pnpm bench
```

`pnpm bench` runs the adapter suite once in Node. To run only the 37 additional workloads, use `pnpm bench --graph-operations`. `pnpm dev` starts the browser runner, which can graph its own measurements.

To generate both the adapter and native results tables, run the following command on an idle machine. It runs each library in a fresh process, checks the results and writes raw process records, machine-readable CSVs and Markdown tables. The report uses Python 3.9 or later.

```sh
pnpm bench:report --output results/local
```

## Workloads

The original suite measures signal creation, computed creation and updates, propagation through fixed graph shapes, and reads from graphs of configurable width, depth and dependency churn. The six configurable graphs specify how many nodes change their dependencies and how many leaves the workload reads. A timing enters the report only if both its output sum and its number of computations match the fixture. Eager libraries can produce the expected sum while doing more work on unread leaves. The exclusions CSV identifies those cases. [Graph configurations](packages/core/src/config.ts)

The additional workloads cover these operations.

- `moveBetweenEffects` switches which of two effects reads a computed. `hideAndShow` temporarily removes its only reader, then reads it again.
- `replaceEffect` replaces the listener on a computed, varying whether the old listener is removed before or after its replacement subscribes.
- `effectChurn` attaches 100 or 10,000 listeners and writes before or after detaching them. `writesAfterChurn` times only the subsequent writes, after 0, 100 or 10,000 listeners have detached.
- `unobservedComputed` reads 1, 100 or 10,000 computeds once, keeps their handles reachable and measures writes while one other computed still has a listener.
- `reorder` reverses the order in which a computed reads the same 2, 100 or 10,000 dependencies.
- `repeatedBatchWrites` writes 100 or 10,000 distinct values to one observed source inside a batch. `writesThenRead` performs the same number of independent writes and reads the computed once afterward.
- `projectedField` tracks one field of a 50-field record with 1, 10, 100 or 1,000 readers. The selected field changes on every write or every twentieth write. Two variants alternate record updates with writes to an individual reader’s local state.

Each additional workload checks observable results before timing. A separate fixture counts computations and listener calls. The timed run checks the final value, takes the fastest of five samples lasting at least 20 ms, and scales the elapsed time to the workload’s fixed operation count. An unsupported operation or a failed correctness assertion produces a report entry with the reason. [Workload implementations](packages/core/src/benches/graphOperations.ts)

## Add a library

Implement the reactive adapter interface and register the adapter in the framework list. The Node and web runners both use that list. Optional operations include individual disposal and synchronous value subscriptions. Libraries with native implementations also have a direct-API report. [Adapter interface](packages/core/src/util/reactiveFramework.ts) · [Framework list](packages/core/src/frameworksList.ts) · [Direct API runner](scripts/native/README.md)
