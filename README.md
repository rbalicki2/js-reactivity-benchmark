# JS Reactivity Benchmark

This suite measures how JavaScript signals libraries create, read and update dependency graphs. It includes 20 workloads from the S.js, Kairo, CellX and Reactively benchmarks, plus 37 workloads for subscriptions, batching, dynamic dependencies and shared computed values.

## Libraries

The adapter suite runs Alien Signals, Angular Signals, Compostate, MobX, Pico, Pota, Preact Signals Core, r3, Reactively, S.js, SolidJS, Svelte, Tansu, Vue and x-reactivity. The Node and browser runners use the same [adapter registry](packages/core/src/frameworksList.ts).

## Results

The published run used Node 24.12.0 on an Apple M5 Pro. The environment records the exact library versions, including [the Pico source measured in this run](vendor/pico-js/README.md).

The adapter runner executes all 57 workloads against 15 libraries. The table shows median milliseconds across five fresh Node processes per library. Each column measures a different amount of work, so compare libraries within a column. The full results include every workload, the reason for each missing time and the Node and package versions used in the run. [Adapter results](results/published/adapters.md) · [Exclusions](results/published/exclusions.csv) · [Environment](results/published/environment.json)

<!-- adapter:start -->

Library | Create signals | Diamond graph | Reverse 100 inputs | Batch 100 writes | Shared field, 100 readers
--- | --- | --- | --- | --- | ---
Alien Signals | 0.697 | 63.5 | 0.0303 | 0.0154 | 0.0881
amadeus-it-group/tansu | 3.32 | 115 | 0.055 | 0.0591 | 0.172
Angular Signals | 6.51 | 116 | 0.188 | 0.0288 | 0.22
Compostate | 7.91 | 261 | 0.0619 | 0.103 | 0.0461
MobX | 8.55 | 267 | 0.0788 | 0.0485 | 0.475
pico-js | 1.54 | 59.3 | 0.0249 | 0.012 | 0.0156
Pota | 2.86 | 126 | 0.0367 | 0.0382 | 0.0974
Preact Signals | 0.655 | 67.6 | 0.0195 | 0.0206 | 0.0761
r3 | 0.777 | 106 | 0.287 | 0.415 | 1.22
Reactively | 0.8 | 79.1 | 0.0282 | 0.0205 | 0.112
s-js | 1.87 | 84.2 | 0.0175 | unsupported | 0.247
SolidJS | 2.78 | 135 | 0.0358 | 0.0483 | 0.116
Svelte v5 | 0.661 | 151 | 0.0905 | 0.0847 | 0.144
Vue | 1.21 | 88.6 | 0.0262 | 0.164 | 0.24
x-reactivity | 7.19 | 222 | 0.139 | 0.0453 | 0.0674

<!-- adapter:end -->

The native runner measures Alien Signals, Pico and Preact Signals Core on the same 57 workloads. It uses each library’s public API directly inside the timed code. Its six process blocks cover every ordering of the three libraries. The native tables include median times and paired intervals for all three library pairs. Adapter and native timings appear in separate reports because adapter calls can change the cost of a read or write. [Native results](results/published/native.md) · [Pairwise comparisons](results/published/native-pairs.csv) · [Native API choices](scripts/native/README.md)

<!-- native:start -->

Library | Create signals | Diamond graph | Reverse 100 inputs | Batch 100 writes | Shared field, 100 readers
--- | --- | --- | --- | --- | ---
Alien Signals | 0.41 | 65.4 | 0.0294 | 0.0143 | 0.0845
pico-js | 0.113 | 54.8 | 0.024 | 0.00876 | 0.0143
Preact Signals | 0.172 | 67.6 | 0.0193 | 0.0179 | 0.0491

<!-- native:end -->

## Run the benchmarks

Install the pinned dependencies with Node 24 and pnpm 10.29.3.

```sh
pnpm install --frozen-lockfile
pnpm bench
```

`pnpm bench` runs the adapter suite once in Node. To run only the 37 additional workloads, use `pnpm bench --graph-operations`. `pnpm dev` starts the browser runner, which can graph its own measurements.

To reproduce both published tables, run the following command on an idle machine. It runs each library in a fresh process, checks the results and writes raw process records, machine-readable CSVs and Markdown tables. The report uses Python 3.9 or later.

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
