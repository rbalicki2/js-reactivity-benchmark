// Run after building packages/core, from a fresh Node process with --expose-gc.
import assert from "node:assert/strict";
import {
  apiGraphCases,
  oneTimeReadControls,
  ownedFieldCases,
  frameworkInfo,
  graphBench,
  graphCases,
  idiomaticGraphCases,
  runTests,
} from "./core.mjs";

const engines = frameworkInfo.map(({ framework }, index) => ({
  index,
  name: framework.name,
  slug: framework.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, ""),
}));
assert.equal(new Set(engines.map(({ slug }) => slug)).size, engines.length);

if (process.argv[2] === "--list") {
  console.log(JSON.stringify(engines, null, 2));
} else {
  assert.equal(typeof globalThis.gc, "function", "run Node with --expose-gc");
  const { index, name } =
    engines.find(({ slug }) => slug === process.argv[2]) ?? {};
  const block = Number(process.argv[3]);
  assert.ok(
    index !== undefined && Number.isInteger(block) && block > 0,
    "expected <framework slug> <block>",
  );

  const rows = [];
  const windows = {};
  const invalid = {};
  const unexpected = new Set();
  // Stock dynamicBench checks its sum/count just after reporting that row.
  // Capture only actual failures. Successful console.assert calls follow the
  // runner's native path; raw reported times are preserved for diagnosis.
  const writeStderr = process.stderr.write;
  process.stderr.write = function (chunk, ...args) {
    const message = String(chunk).trim();
    if (message.startsWith("Assertion failed")) {
      if (message.startsWith("Assertion failed: unstable: ")) {
        const failures = (invalid.unstable ??= []);
        if (!failures.includes(message)) failures.push(message);
        return true;
      }
      const row = rows.at(-1);
      if (
        row &&
        (message.startsWith("Assertion failed: count " + name + " ") ||
          message.startsWith("Assertion failed: sum " + name + " "))
      ) {
        (invalid[row.test] ??= []).push(message);
      } else {
        unexpected.add((row?.test ?? "warm-up") + " | " + message);
      }
      return true;
    }
    return writeStderr.call(this, chunk, ...args);
  };
  let start = Date.now();
  const record = (row) => {
    assert.equal(row.framework, name);
    assert.ok(
      !Object.hasOwn(windows, row.test),
      "duplicate result: " + row.test,
    );
    assert.ok(
      row.time === null
        ? typeof row.skip === "string"
        : Number.isFinite(row.time) && row.time > 0,
    );
    const end = Date.now();
    rows.push(row);
    windows[row.test] = { start, end };
    start = end;
  };
  const controlsOnly = process.argv.includes("--one-time-read-controls");
  const confirmControls = process.argv.includes("--confirm-one-time-reads");
  if (process.argv.includes("--response-batch")) {
    const entry = frameworkInfo[index];
    const cases = entry.framework.synchronousValueSubscriptions ? idiomaticGraphCases : graphCases;
    const response = cases.filter(c => c.name === "batchDistinctSources 256");
    assert.equal(response.length, 1);
    await graphBench([entry], record, response);
  } else if (!controlsOnly) {
    const mode = process.argv.includes("--recommended") ? "recommended" : "compatibility";
    await runTests([frameworkInfo[index]], record, mode);
  }
  if (process.argv.includes("--with-api-variants") || confirmControls) {
    await graphBench([frameworkInfo[index]], record, apiGraphCases);
  }
  if (controlsOnly || confirmControls) {
    const cases = block > 3 ? [...oneTimeReadControls].reverse() : oneTimeReadControls;
    const firstControl = rows.length;
    await graphBench([frameworkInfo[index]], (row) => {
      assert.equal(row.work.counts.unobserved ?? 0, 0);
      assert.equal(row.work.counts.observed, row.work.steps);
      assert.equal(row.work.counts.reader, row.work.steps);
      record(row);
    }, cases);
    const controls = rows.splice(firstControl);
    rows.push(...controls.sort((a, b) => a.test.localeCompare(b.test)));
  }
  if (process.argv.includes("--owned-fields")) {
    await graphBench([frameworkInfo[index]], record, ownedFieldCases);
  }
  process.stderr.write = writeStderr;
  assert.deepEqual([...unexpected], [], "unmapped verifier failure");
  console.log(
    JSON.stringify({
      framework: name,
      block,
      node: process.version,
      rows,
      windows,
      invalid,
    }),
  );
}
