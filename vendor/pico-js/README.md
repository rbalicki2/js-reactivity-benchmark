# `@isograph/pico-js`

The benchmark installs Pico from this directory. The TypeScript files in `src/` match `libs/pico-js/src/` at [Isograph commit `088e3e0b1`](https://github.com/isographlabs/isograph/tree/088e3e0b184f3b6642c418cd9f8e1c902a8a2fd8/libs/pico-js/src). [The upstream merge on main](https://github.com/isographlabs/isograph/tree/fff933bbed6ef8f1d6bdf3ca1ad631bed48d534c/libs/pico-js/src) contains the same source tree, `b978ff43126431503fd0205b0557c1853d141934`. The package layout comes from Patryk Walach's adapter at commit `7814ee02edf6c7e069a211417316cd03d81bee64` in `PatrykWalach/js-reactivity-benchmark`.

The adapter passes the current computation to Pico when it reads a dependency. A repeated top-level read retains the computation until cleanup. A one-time read calls `readDerivedOutsideComputation` without retaining it. A value listener attaches directly to the computation with `retainDerivedNode`. Each effect runs in a retained computation and discards the effect function's return value. Disposing an individual effect releases its retain.

The adapter skips a write when the new source value equals the old one. Nested batches flush when the outermost batch ends. The adapter also runs any scheduled disposal at that point, after each standalone write that changes a value, and at cleanup.
