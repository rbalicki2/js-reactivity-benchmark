# Native API results

Each cell gives the median time in milliseconds across six blocks, one for each library order. The pairwise CSV reports the percentage change in A’s time relative to B and a pointwise paired 95% bootstrap interval. A negative change means A was faster. [Pairwise comparisons](native-pairs.csv) · [Process records](native-records/)

Workload (ms) | Alien Signals | pico-js | Preact Signals
--- | --- | --- | ---
createSignals | 0.41 | 0.113 | 0.172
createComputations | 21.9 | 20.4 | 35.2
updateSignals | 229 | 139 | 194
avoidablePropagation | 75.1 | 73.2 | 76.2
broadPropagation | 64.2 | 52.5 | 68.5
deepPropagation | 26.1 | 21.4 | 25.6
diamond | 65.4 | 54.8 | 67.6
mux | 55.3 | 49.5 | 61.4
repeatedObservers | 10.3 | 9.47 | 9.14
triangle | 18.2 | 15.2 | 20.1
unstable | 10.4 | 7.28 | 12
molBench | 12.4 | 12.3 | 12.3
cellx1000 | 2.96 | 1.82 | 6.43
cellx2500 | 7.76 | 4.44 | 13.5
2-10x5 - lazy80% | 116 | 80.8 | 121
6-10x10 - dyn25% - lazy80% | 80 | 51.2 | 85
4-1000x12 - dyn5% | 177 | 117 | 207
25-1000x5 | 250 | 136 | 285
3-5x500 | 57.5 | 42.5 | 67.1
6-100x15 - dyn50% | 111 | 84 | 120
moveBetweenEffects | 0.0648 | 0.0503 | 0.0776
replaceEffect dispose first | 0.0284 | 0.01 | 0.0349
replaceEffect create first | 0.0199 | 0.00874 | 0.0317
hideAndShow | 0.0832 | 0.0585 | 0.085
effectChurn write after dispose 100 | 0.0923 | 0.0601 | 0.141
effectChurn write before dispose 100 | 0.133 | 0.065 | 0.199
effectChurn write after dispose 10000 | 0.941 | 0.564 | 1.39
effectChurn write before dispose 10000 | 1.33 | 0.612 | 1.94
writesAfterChurn 0 | 0.00369 | 0.00451 | 0.00465
writesAfterChurn 100 | 0.00631 | 0.00505 | 0.00484
writesAfterChurn 10000 | 0.00631 | 0.00507 | 0.00484
unobservedComputed 1 | 0.0823 | 0.0548 | 0.0854
unobservedComputed 100 | 0.00528 | 0.000585 | 0.000909
unobservedComputed 10000 | 0.254 | 0.000116 | 0.000181
reorder 2 | 0.0663 | 0.0605 | 0.0635
reorder 100 | 0.0294 | 0.024 | 0.0193
reorder 10000 | 0.646 | 0.643 | 0.547
repeatedBatchWrites 100 | 0.0143 | 0.00876 | 0.0179
writesThenRead 100 | 0.0194 | 0.00862 | 0.0162
repeatedBatchWrites 10000 | 0.13 | 0.0884 | 0.173
writesThenRead 10000 | 0.201 | 0.0981 | 0.165
projectedField rare 1 | 0.0139 | 0.0126 | 0.0132
projectedField rare 10 | 0.0202 | 0.013 | 0.0185
projectedField rare 100 | 0.0845 | 0.0143 | 0.0491
projectedField rare 1000 | 0.804 | 0.0289 | 0.8
projectedField always 1 | 0.00972 | 0.00819 | 0.00933
projectedField always 10 | 0.0221 | 0.0109 | 0.0244
projectedField always 100 | 0.157 | 0.0367 | 0.189
projectedField always 1000 | 1.87 | 0.318 | 2.06
projectedField rare + local 1 | 0.00862 | 0.00837 | 0.00854
projectedField rare + local 10 | 0.0127 | 0.00889 | 0.0116
projectedField rare + local 100 | 0.0502 | 0.0121 | 0.0319
projectedField rare + local 1000 | 0.504 | 0.0518 | 0.51
projectedField stable + local 1 | 0.00933 | 0.00842 | 0.00847
projectedField stable + local 10 | 0.0124 | 0.00852 | 0.0104
projectedField stable + local 100 | 0.047 | 0.0085 | 0.0272
projectedField stable + local 1000 | 0.447 | 0.00874 | 0.371
