# Comparing signals libraries

The [native runner](native/README.md) measures Pico, Alien Signals and Preact Signals Core by default. The two-library adapter run is available with `--adapter-comparison`.

The 38 added workloads cover nine families at specified sizes. The application behavior determines the API before timing.

- When the visible reader changes or disappears, an effect tracks the condition and reads the shared value only while visible.
- Replacing a listener, attaching and removing many listeners, and writing after listeners leave all use a direct subscription to the shared computed value. All three libraries deliver its initial value at attachment. Alien implements that listener with an effect that reads one computed.
- A one-time read leaves the handle usable without requesting a persistent cache. Pico uses an unretained read. The remaining live listener receives only the doubled value.
- Reordering a list leaves the items as dependencies of the computed list. Its listener subscribes to the list.
- A normalized response writes to 256 distinct, persistent sources in one batch. A single subscriber totals all 256 committed values. The checker requires one delivery per batch.
- Multiple writes inside one batch commit together. A sequence of independent writes followed by a read uses standalone writes and keeps the repeatedly read computation cached.
- When every reader consumes only the projected field, each reader subscribes to that field. When a reader also consumes an independent local value, an effect reads both inputs. Pico keeps the shared projection eager for the readers' lifetime. Preact and Alien track the computed through the effects.

The 33 alternative API rows cover 25 of the 38 added workloads. They consist of two listener replacements, four churn cases, three one-time reads, sixteen observed projections and eight subscriptions to projections. The eight subscription-to-projection cases use the same workloads as eight of the observed projections. The remaining thirteen workloads have no row in that 33-case experiment. The alternatives run only with `--with-api-variants`. The eight one-time-read controls run with `--one-time-read-controls`. Neither option contributes a row to the default comparison.
