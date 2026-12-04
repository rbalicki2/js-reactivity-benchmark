# Writing 256 distinct sources in one batch

Each simulated response writes a different integer to every one of 256 existing sources. One subscriber reads all 256 and sums them once when the batch commits. Before timing, the runner checks each of four successive sums against its closed-form value and checks that exactly four deliveries occurred. Source allocation, subscribing and verification happen outside the timed loop.

The table reports microseconds per batch (lower is faster). Each fresh Node process reports the fastest of five samples of at least 20 ms at the selected iteration count. The estimate is the median across processes; the range is the observed minimum and maximum. Native code calls each library directly. Adapter timings include the common benchmark interface.

## Native API

| Library | Median µs/batch | Range µs/batch |
| --- | ---: | ---: |
| r3 | 1.51 | 1.49–1.57 |
| preact-signals | 1.95 | 1.93–2.00 |
| pico-js | 2.64 | 2.61–2.69 |
| alien-signals | 2.82 | 2.81–2.91 |

## Adapter API

| Library | Median µs/batch | Range µs/batch |
| --- | ---: | ---: |
| r3 | 1.73 | 1.69–1.79 |
| reactively | 2.41 | 2.37–2.49 |
| preact-signals | 2.80 | 2.36–2.84 |
| pico-js | 3.17 | 3.06–3.22 |
| alien-signals | 3.46 | 3.41–3.54 |
| angular-signals | 4.43 | 4.27–4.48 |
| vue | 5.52 | 5.16–5.89 |
| s-js | 6.67 | 6.05–7.22 |
| amadeus-it-group-tansu | 6.86 | 6.59–6.93 |
| pota | 7.16 | 6.47–7.33 |
| solidjs | 7.41 | 7.11–8.47 |
| mobx | 7.41 | 7.30–7.54 |
| x-reactivity | 9.23 | 8.76–9.52 |
| svelte-v5 | 15.72 | 15.45–16.81 |
| compostate | 15.90 | 15.76–16.50 |

[Process measurements](samples.csv) · [Paired native comparisons and 95% intervals](comparison.csv) · [Versions and run order](environment.json)

Run `python3 scripts/response_batches.py --output results/local-response` from the repository root.
