import { afterEach, expect, test } from "vitest";
import { picoJsFramework as pico } from "./picoJs";

afterEach(() => pico.cleanup());

test("nested batches refresh live readers once at the outer boundary", () => {
  const source = pico.signal(0);
  const derived = pico.computed((ctx) => source.read(ctx) + 1);
  const seen: number[] = [];
  pico.effect((ctx) => seen.push(derived.read(ctx)));
  pico.withBatch(() => {
    source.write(1);
    pico.withBatch(() => source.write(2));
    expect(seen).toEqual([1]);
  });
  source.write(2);
  expect(seen).toEqual([1, 3]);
});

test("a disposed reader and a cleaned-up build stop independently", () => {
  const source = pico.signal(0);
  const first: number[] = [];
  const second: number[] = [];
  const scoped: number[] = [];
  const [stopFirst, stopSecond] = pico.withBuild(() => {
    pico.effect((ctx) => scoped.push(source.read(ctx)));
    return [
      pico.effectWithDispose!((ctx) => first.push(source.read(ctx))),
      pico.effectWithDispose!((ctx) => second.push(source.read(ctx))),
    ];
  });

  stopFirst();
  source.write(1);
  pico.cleanup();
  stopSecond();
  source.write(2);
  expect(first).toEqual([0]);
  expect(second).toEqual([0, 1]);
  expect(scoped).toEqual([0, 1]);
});
