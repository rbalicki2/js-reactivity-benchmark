# Native API results

Each cell gives the median time in milliseconds across six blocks, one for each library order. The pairwise CSV reports the percentage change in A’s time relative to B and a pointwise paired 95% bootstrap interval. A negative change means A was faster. [Pairwise comparisons](native-pairs.csv) · [Process records](native-records/)

Workload (ms) | Alien Signals | pico-js | Preact Signals
--- | --- | --- | ---
createSignals | 0.356 | 0.113 | 0.172
createComputations | 21.5 | 20.4 | 35.1
updateSignals | 227 | 137 | 193
avoidablePropagation | 73.9 | 72.4 | 74.5
broadPropagation | 64.3 | 51.9 | 68
deepPropagation | 25.6 | 21.1 | 25.3
diamond | 63.5 | 53.2 | 67.7
mux | 55 | 49.2 | 59.6
repeatedObservers | 10.2 | 9.17 | 8.83
triangle | 17.7 | 15.1 | 20.1
unstable | 10.4 | 7.29 | 12
molBench | 12.4 | 12.2 | 12.2
cellx1000 | 3.12 | 1.86 | 6.54
cellx2500 | 8.07 | 4.38 | 13.8
2-10x5 - lazy80% | 115 | 79.7 | 119
6-10x10 - dyn25% - lazy80% | 79.1 | 50.7 | 84.7
4-1000x12 - dyn5% | 174 | 114 | 220
25-1000x5 | 244 | 135 | 288
3-5x500 | 56.1 | 42 | 66.3
6-100x15 - dyn50% | 108 | 81.5 | 119
moveBetweenEffects | 0.0645 | 0.0498 | 0.0732
replaceEffect dispose first | 0.0285 | 0.01 | 0.0346
replaceEffect create first | 0.02 | 0.00848 | 0.0311
hideAndShow | 0.0824 | 0.0583 | 0.0838
effectChurn write after dispose 100 | 0.0924 | 0.0595 | 0.141
effectChurn write before dispose 100 | 0.131 | 0.0642 | 0.201
effectChurn write after dispose 10000 | 0.936 | 0.559 | 1.38
effectChurn write before dispose 10000 | 1.31 | 0.609 | 1.92
writesAfterChurn 0 | 0.00367 | 0.00447 | 0.00462
writesAfterChurn 100 | 0.00623 | 0.00498 | 0.00485
writesAfterChurn 10000 | 0.00628 | 0.00502 | 0.00485
unobservedComputed 1 | 0.0798 | 0.0525 | 0.0827
unobservedComputed 100 | 0.00529 | 0.000567 | 0.000907
unobservedComputed 10000 | 0.254 | 0.000112 | 0.000182
reorder 2 | 0.0649 | 0.0597 | 0.0634
reorder 100 | 0.0286 | 0.0231 | 0.0191
reorder 10000 | 0.642 | 0.638 | 0.543
repeatedBatchWrites 100 | 0.013 | 0.00856 | 0.0176
writesThenRead 100 | 0.0193 | 0.00881 | 0.0161
repeatedBatchWrites 10000 | 0.125 | 0.0869 | 0.167
writesThenRead 10000 | 0.195 | 0.099 | 0.164
projectedField rare 1 | 0.0139 | 0.0128 | 0.0131
projectedField rare 10 | 0.0196 | 0.0132 | 0.0179
projectedField rare 100 | 0.0821 | 0.0145 | 0.0568
projectedField rare 1000 | 0.772 | 0.029 | 0.804
projectedField always 1 | 0.00952 | 0.00803 | 0.00922
projectedField always 10 | 0.0215 | 0.0106 | 0.0242
projectedField always 100 | 0.157 | 0.0362 | 0.185
projectedField always 1000 | 1.82 | 0.314 | 2.06
projectedField rare + local 1 | 0.00847 | 0.00855 | 0.00841
projectedField rare + local 10 | 0.0125 | 0.00919 | 0.0115
projectedField rare + local 100 | 0.0496 | 0.0124 | 0.0315
projectedField rare + local 1000 | 0.472 | 0.0557 | 0.453
projectedField stable + local 1 | 0.00921 | 0.0085 | 0.00837
projectedField stable + local 10 | 0.0121 | 0.00874 | 0.0102
projectedField stable + local 100 | 0.0462 | 0.00874 | 0.0372
projectedField stable + local 1000 | 0.427 | 0.00874 | 0.374
