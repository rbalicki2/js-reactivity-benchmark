import assert from "node:assert/strict";
const { name, run, validate } = await import(process.argv[2]);
if (process.argv[3] === "--validate") {
  console.log(JSON.stringify(validate()));
} else {
  assert.equal(typeof global.gc, "function");
  const rows = [];
  // Successful upstream assertions keep Node's native implementation.
  const write = process.stderr.write;
  process.stderr.write = function (chunk, ...args) {
    if (String(chunk).startsWith("Assertion failed")) throw Error(String(chunk));
    return write.call(this, chunk, ...args);
  };
  await run((row) => {
    assert.equal(row.framework, name);
    assert(Number.isFinite(row.time) && row.time > 0);
    rows.push(row);
  });
  process.stderr.write = write;
  assert.equal(new Set(rows.map((row) => row.test)).size, process.argv.includes("--response-batch") ? 1 : 58);
  console.log(
    JSON.stringify({
      framework: name,
      block: Number(process.argv[3]),
      node: process.version,
      rows,
      invalid: {},
    }),
  );
}
