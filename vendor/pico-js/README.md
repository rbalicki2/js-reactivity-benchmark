# `@isograph/pico-js`

The benchmark installs Pico from this directory. The TypeScript files in `src/` match `libs/pico-js/src/` at [Isograph commit `90df01be2`](https://github.com/isographlabs/isograph/tree/90df01be267680bacbddff333a805cfcc6610a9b/libs/pico-js/src). The package layout comes from Patryk Walach's adapter at commit `7814ee02edf6c7e069a211417316cd03d81bee64` in `PatrykWalach/js-reactivity-benchmark`.

The adapter passes the current computation to Pico when it reads a dependency. A repeated top-level read retains the computation until cleanup. A one-time read calls `readDerivedOutsideComputation` without retaining it. A value listener attaches directly to the computation with `retainDerivedNode`. Each effect runs in a retained computation and discards the effect function's return value. Disposing an individual effect releases its retain.

The adapter skips a write when the new source value equals the old one. Nested batches flush when the outermost batch ends. The adapter also runs any scheduled disposal at that point, after each standalone write that changes a value, and at cleanup.
