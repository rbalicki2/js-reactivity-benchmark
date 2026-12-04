# Pico benchmark results

## JS Reactivity Benchmark rankings

Pico finished first on 35 of 57 workloads and in the top three on 52. The adapter cohort used five fresh Node processes per library on an Apple M5 Pro with Node 24.12.0. The 15 libraries include stock r3. Pico had the lower median on 37 of the 46 workloads with valid timings for both libraries. r3 had the lower median on nine. Its adapter lacked support for eight other workloads and failed correctness checks on three.

| Workloads | First | Second | Third | Fourth | Seventh | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Original suite | 9 | 7 | 2 | 1 | 1 | 20 |
| Added workloads | 26 | 4 | 4 | 3 | 0 | 37 |
| All workloads | 35 | 11 | 6 | 4 | 1 | 57 |

Pico's rank is one plus the number of qualifying median times strictly below Pico's median. The calculation uses the unrounded values and excludes timings that failed a workload check or lacked adapter support. The first 20 distinct workloads in the CSV are the original suite. The report uses Pico `088e3e0b1` and stock r3 `451bd307`. [Per-workload ranks](pico-adapter-ranks.csv) · [All library medians](adapters.md) · [Full-precision CSV](adapter.csv) · [Raw process records](adapter-records/) · [Exclusions](exclusions.csv) · [Environment and library revisions](environment.json) · [Reproduction instructions](../../README.md#run-the-benchmarks)

## Response batches

The [256-source response benchmark](response-batches/README.md) measures one subscriber reading the committed response after 256 distinct writes. It has five process blocks for 15 adapters and eight blocks for four native implementations. The 57-workload ranking above predates this measurement and uses its original Pico revision.

## Isograph application comparison

Of the 21 completed application cases, the original PR benchmark found 11 faster, one slower, and nine inconclusive for Pico against Alien Signals. Against Preact Signals Core it found 12 faster, zero slower, and nine inconclusive. Counts use one primary event latency per case and a pointwise paired 95% interval. The application and projection comparison pinned Pico `26644a430`, Alien Signals 3.2.1 and Preact Signals Core 1.14.5. [Application and projection timings with intervals](application.md) · [Additional reactivity suites](application-reactivity-suites.md) · [Full-precision estimates and detailed metrics](https://raw.githubusercontent.com/rbalicki2/js-reactivity-benchmark/405dca72262bc0d6b9feb35b1064fad3fbc408af/b/all.csv) · [Original PR report](https://github.com/isographlabs/isograph/pull/1027#issuecomment-7286974637)

A separate run with stock r3 yielded no comparable timings for those 21 application cases. The tested adapter could not reproduce unmounting and remounting cached subscriptions in 18 cases. In the other three, the first direct read of a newly discovered nested computed gave `undefined` before stabilization. The eligibility file covers 38 cases, including the 21 completed application cases, a depth-1,000 case that also failed on Pico, and 16 qualifying projected-field cases. The source and probe record behavior of this integration at the pinned revision. [Eligibility by case](r3/r3-eligibility.json) · [Application exclusions](r3/application-exclusions.json) · [Probe observations](r3/probe-r3.json) · [Tested adapter](r3/application-adapter.ts.txt) · [Pinned r3 API](https://github.com/milomg/r3/blob/451bd307d851e500d52ebb31bbd8b2216ef534c4/src/index.ts)

## Direct API comparisons

The original direct API cohort ran Alien Signals, Pico and Preact Signals Core in six fresh-process orders across all 57 workloads. It used the same Pico revision as the adapter ranking. [Native report](native.md) · [Paired intervals](native-pairs.csv) · [Raw process records](native-records/) · [API choices](../../scripts/native/README.md)

A later direct API cohort compared regular Pico `5ebebf26d` and stock r3 `451bd307` in six matched process blocks on Node 24.12.0. Of the 55 cases that passed the exact-work checks, 32 favored Pico, 17 favored r3 and six had a pointwise paired 95% interval spanning equal time. r3's two exclusions were lazy graph workloads on which it performed more computations than the fixtures require. The paired CSV reports Pico's elapsed-time percentage relative to r3. A negative number favors Pico. [All 57 rows and exclusions](r3/native-pairs.csv) · [Revisions, hashes and process order](r3/native-environment.json) · [Raw block 1](r3/native-block-1.json) · [2](r3/native-block-2.json) · [3](r3/native-block-3.json) · [4](r3/native-block-4.json) · [5](r3/native-block-5.json) · [6](r3/native-block-6.json)
