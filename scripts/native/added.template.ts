// The builder expands these operations to public calls for one library.
// CHECK appears only in the separately built correctness fixtures.
function workload(name, iterations, build, checkSteps = 4) {
  return { name, iterations, build, checkSteps };
}

function readers(move) {
  return workload(
    move ? "moveBetweenEffects" : "hideAndShow",
    1000,
    (count) => {
      const input = SOURCE(1),
        visible = SOURCE(true);
      const doubled = DERIVED((ctx) => {
        CHECK("derived");
        return 2 * INPUT(input, ctx);
      });
      let last = 0;
      OWN_EFFECT((ctx) => {
        CHECK("reader");
        if (INPUT(visible, ctx)) last = DEP(doubled, ctx);
      });
      if (move)
        OWN_EFFECT((ctx) => {
          CHECK("reader");
          if (!INPUT(visible, ctx)) last = -DEP(doubled, ctx);
        });
      return {
        run(round) {
          if (move) WRITE(visible, round % 2 === 0);
          else {
            WRITE(visible, false);
            WRITE(visible, true);
          }
          return last;
        },
        expected: (round) => (move && round % 2 ? -2 : 2),
      };
    },
  );
}

function replace(disposeFirst) {
  return workload(
    "replaceEffect " + (disposeFirst ? "dispose first" : "create first"),
    500,
    (count) => {
      const input = SOURCE(1);
      const doubled = DERIVED((ctx) => {
        CHECK("derived");
        return 2 * INPUT(input, ctx);
      });
      let last = 0;
      function attach(round) {
        return LISTEN(doubled, (value) => {
          CHECK("reader");
          last = value + round;
        });
      }
      let active = attach(0);
      return {
        run(round) {
          if (disposeFirst) {
            STOP(active);
            active = attach(round);
          } else {
            const replacement = attach(round);
            STOP(active);
            active = replacement;
          }
          return last;
        },
        expected: (round) => 2 + round,
        dispose() {
          STOP(active);
        },
      };
    },
  );
}

function churn(n, live) {
  return workload(
    "effectChurn " +
      (live ? "write before dispose " : "write after dispose ") +
      n,
    Math.max(2, 2000 / n),
    (count) => {
      const source = SOURCE(0);
      const doubled = DERIVED((ctx) => {
        CHECK("shared");
        return 2 * INPUT(source, ctx);
      });
      let last = -1;
      return {
        run(round) {
          const readers = Array.from({ length: n }, () =>
            LISTEN(doubled, (value) => {
              CHECK("reader");
              last = value;
            }),
          );
          if (live) WRITE(source, round);
          for (const reader of readers) STOP(reader);
          if (!live) WRITE(source, round);
          DRAIN();
          return last;
        },
        expected: (round) => 2 * (live ? round : round - 1),
      };
    },
  );
}

function afterChurn(n) {
  return workload("writesAfterChurn " + n, 1000, (count) => {
    const source = SOURCE(0);
    const doubled = DERIVED((ctx) => {
      CHECK("shared");
      return 2 * INPUT(source, ctx);
    });
    let last = 0,
      mounted = 0;
    const handles = Array.from({ length: n }, () =>
      LISTEN(doubled, (value) => {
        CHECK("reader");
        last = value;
        mounted++;
      }),
    );
    return {
      prepare() {
        if (mounted !== n) throw Error("Missing initial values");
        for (const handle of handles) STOP(handle);
        handles.length = 0;
        DRAIN();
      },
      run(round) {
        WRITE(source, round);
        return last;
      },
      expected: () => 0,
    };
  });
}

function readOnce(n) {
  return workload(
    "unobservedComputed " + n,
    Math.max(4, Math.floor(2000 / n)),
    (count) => {
      const source = SOURCE(0);
      const doubled = DERIVED((ctx) => {
        CHECK("observed");
        return 2 * INPUT(source, ctx);
      });
      let last = 0;
      const observer = LISTEN(doubled, (value) => {
        CHECK("reader");
        last = value;
      });
      const handles = Array.from({ length: n }, () =>
        DERIVED((ctx) => {
          CHECK("unobserved");
          return 2 * INPUT(source, ctx);
        }),
      );
      for (const handle of handles) PULL(handle);
      return {
        run(round) {
          WRITE(source, round);
          return last;
        },
        expected: (round) => 2 * round,
        checkAfterWrites(round) {
          for (const handle of handles)
            if (PULL(handle) !== 2 * round) throw Error("Stale one-time read");
        },
        dispose() {
          STOP(observer);
          handles.length = 0;
        },
      };
    },
  );
}

function reorder(n) {
  return workload(
    "reorder " + n,
    Math.max(4, Math.floor(2000 / n)),
    (count) => {
      const items = Array.from({ length: n }, (_, i) =>
        DERIVED(() => {
          CHECK("item");
          return i;
        }),
      );
      const reversed = [...items].reverse(),
        order = SOURCE(items);
      const list = DERIVED((ctx) => {
        CHECK("list");
        return INPUT(order, ctx).map((item) => DEP(item, ctx));
      });
      let first = 0;
      const observer = LISTEN(list, (result) => {
        CHECK("reader");
        first = result[0];
      });
      return {
        run(round) {
          WRITE(order, round % 2 ? reversed : items);
          return first;
        },
        expected: (round) => (round % 2 ? n - 1 : 0),
        dispose() {
          STOP(observer);
        },
      };
    },
  );
}

function writes(n, batched) {
  return workload(
    (batched ? "repeatedBatchWrites " : "writesThenRead ") + n,
    Math.max(4, Math.floor(4000 / n)),
    (count) => {
      const input = SOURCE(0);
      const doubled = DERIVED((ctx) => {
        CHECK("derived");
        return 2 * INPUT(input, ctx);
      });
      let last = 0,
        next = 0;
      if (!batched) {
        OWN_LAZY(doubled);
        last = PULL(doubled);
        return {
          run() {
            for (let i = 0; i < n; i++) WRITE(input, ++next);
            return (last = PULL(doubled));
          },
          expected: (round) => 2 * n * round,
        };
      }
      const reader = LISTEN(doubled, (value) => {
        CHECK("reader");
        last = value;
      });
      return {
        run() {
          BATCH(() => {
            for (let i = 0; i < n; i++) WRITE(input, ++next);
          });
          return last;
        },
        expected: (round) => 2 * n * round,
        dispose() {
          STOP(reader);
        },
      };
    },
  );
}

function projection(n, mode) {
  return workload(
    "projectedField " + mode + " " + n,
    80,
    (count) => {
      let record = Object.fromEntries(
        Array.from({ length: 50 }, (_, i) => ["g" + i, 0]),
      );
      const source = SOURCE(record);
      const field = DERIVED((ctx) => {
        CHECK("projection");
        return INPUT(source, ctx).g0;
      });
      const withLocal = mode.endsWith("+ local");
      if (withLocal) OWN_EAGER(field);
      const local = Array.from({ length: withLocal ? n : 0 }, () => SOURCE(0));
      const values = Array(n).fill(0);
      let total = 0,
        writes = 0;
      for (let i = 0; i < n; i++) {
        const update = (value) => {
          CHECK("reader");
          total += value - values[i];
          values[i] = value;
        };
        if (withLocal)
          OWN_EFFECT((ctx) => update(INPUT(local[i], ctx) + DEP(field, ctx)));
        else OWN_LISTENER(field, update);
      }
      return {
        run(round) {
          if (withLocal && round % 2 === 0) {
            const i = (round / 2 - 1) % n;
            WRITE(local[i], PEEK(local[i]) + 1);
          } else {
            writes++;
            const change =
              mode === "always" ||
              (mode !== "stable + local" && writes % 20 === 0);
            const key = change ? "g0" : "g" + (1 + (writes % 49));
            record = { ...record, [key]: record[key] + 1 };
            WRITE(source, record);
          }
          return total;
        },
        expected(round) {
          const sources = withLocal ? Math.ceil(round / 2) : round;
          const changes =
            mode === "always"
              ? sources
              : mode === "stable + local"
                ? 0
                : Math.floor(sources / 20);
          return changes * n + (withLocal ? Math.floor(round / 2) : 0);
        },
      };
    },
    40,
  );
}

export const cases = [
  readers(true),
  replace(true),
  replace(false),
  readers(false),
  ...[100, 10000].flatMap((n) => [churn(n, false), churn(n, true)]),
  ...[0, 100, 10000].map(afterChurn),
  ...[1, 100, 10000].map(readOnce),
  ...[2, 100, 10000].map(reorder),
  ...[100, 10000].flatMap((n) => [writes(n, true), writes(n, false)]),
  ...["rare", "always", "rare + local", "stable + local"].flatMap((mode) =>
    [1, 10, 100, 1000].map((n) => projection(n, mode)),
  ),
  responseBatch,
];
