# Isograph application benchmarks

These are the driver, application model, and engine adapters used for the [published S1–S15 results](../../results/published/application.md). The model generates its records and event sequences from a seed. It simulates operations such as opening a screen, appending a page, editing an item, rolling back an optimistic update, and switching between cached routes. It runs in Node and measures the reactive work of each event. It does not mount a browser UI or fetch live data.

## Run with Preact

From the repository root with Node 24.12.0 and pnpm 10.29.3:

```sh
pnpm --filter isograph-app-benchmark install --frozen-lockfile
pnpm bench:app --engine preact --scenario S2 --blocks 1
```

This runs the navigation scenario at the published size. To run the full application suite against Preact, or to compare all three engines:

```sh
pnpm bench:app --engine preact
pnpm bench:app
```

Each timed block starts a fresh Node process per engine and scenario. The seed is the block number multiplied by 1,000,003. The engine order rotates across blocks. By default the runner measures five blocks per case and ten for S15a. It prints median latency across the completed processes and writes each driver’s full JSON output to a new directory under `results/local/`. To select a destination, pass `--output` and the path of a new directory.

Use `--size small` for a quicker run. The published timings used `--size reference`. Use `--mode counting` to inspect the same workload with application counters enabled and seed 1. Counting runs are separate from timings. Run `pnpm bench:app --help` to list the accepted scenario IDs. The published cohort used the named variants of S1–S15, including three depths for S12 and no S11. At depth 1,000 all three published builds overflowed the stack. The runner preserves that outcome in the raw JSON and excludes failed reads from latency summaries.

## Source and versions

- [app.ts](app.ts) defines the scenarios, event sizes, and fixture construction. [model.ts](model.ts) implements the records, derived fields, components, and work counters.
- [driver.ts](driver.ts) executes the events and records setup, cold and warm latency, cleanup, idle work, and GC observations. For most workloads the primary measurement is the median warm event duration. S1 uses the cold load and S12 times a first recursive read.
- [engine-preact.ts](engine-preact.ts) uses Preact Signals Core 1.14.5. [engine-alien.ts](engine-alien.ts) uses Alien Signals 3.2.1. Both package versions are pinned separately from the 57-workload adapter suite.
- [engine-pico.ts](engine-pico.ts) uses the [vendored Pico source](vendor/pico/) from measured revision `4c24542d7`, with the `updates2` scheduler used for the published run. Its compiled engine matched [the public Pico PR revision](https://github.com/isographlabs/isograph/pull/1027/commits/26644a43047ed42869f6b347c6da9c0580e497a8). That revision exposed no engine-internal counters. The fixture still counts application computations, notifications, renders, writes, skipped writes, and resolver exceptions.
