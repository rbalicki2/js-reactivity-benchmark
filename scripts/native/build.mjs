// Build the same workloads against one library at a time. The generated sources
// are kept beside the results so the API calls in the timed loops can be inspected.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const core = path.join(root, "packages/core");
const require = createRequire(path.join(core, "package.json"));
const ts = require("typescript"),
  esbuild = require("esbuild");
const [engine, out, picoEntry, workloadFilter] = process.argv.slice(2);
const pico = engine === "pico-js",
  alien = engine === "alien-signals";
const r3 = engine === "r3";
const responseOnly = workloadFilter === "--response-batch";
assert(pico || alien || engine === "preact-signals" || (r3 && responseOnly));
const generated = path.join(out, "generated");
const runtime = path.join(generated, "runtime.ts");
const quote = JSON.stringify;
fs.mkdirSync(generated, { recursive: true });
function preactEntry() {
  const cjs = require.resolve("@preact/signals-core", {
    paths: [path.dirname(require.resolve("@preact/signals"))],
  });
  const dir = path.dirname(path.dirname(cjs));
  const manifest = JSON.parse(
    fs.readFileSync(path.join(dir, "package.json"), "utf8"),
  );
  return path.resolve(dir, manifest.exports["."].import);
}
const library = pico
  ? picoEntry
  : alien
    ? require.resolve("alien-signals/esm")
    : r3 ? path.join(core, "src/vendor/r3/index.ts") : preactEntry();
const engineName = pico
  ? "pico-js"
  : alien
    ? "Alien Signals"
    : r3 ? "r3" : "Preact Signals";
const runtimeSource = pico
  ? `
export {createSourceNode as source, createDerivedNode as derived, readSource, readDerived, readDerivedOutsideComputation as pull, retainDerivedNode as retain, releaseRetain as release, writeSource, startWriteBatch as begin, endWriteBatch as end, disposeAll as drain} from ${quote(library)};
import {releaseRetain, disposeAll} from ${quote(library)};
export const owned = [], noop = () => {};
export function cleanup() { for(const handle of owned) releaseRetain(handle); owned.length=0; disposeAll(); }
export function withBuild(fn) {return fn();}
`
  : alien
    ? `
export {signal as source, computed as derived, effect, startBatch as begin, endBatch as end} from ${quote(library)};
import {effectScope} from ${quote(library)};
const scopes = [];
export const noop=()=>{};
export function withBuild(fn) { let value; scopes.push(effectScope(()=>{value=fn();})); return value; }
export function cleanup() { for(const stop of scopes) stop(); scopes.length=0; }
export function drain() {}
`
    : r3 ? `
export {signal as source, read as value, setSignal as assign, computed as effect, stabilize as commit} from ${quote(library)};
export function withBuild(fn) {return fn();}
export function cleanup() {}
export function drain() {}
` : `
export {signal as source, computed as derived, effect, batch} from ${quote(library)};
export const owned=[], noop=()=>{};
export function withBuild(fn) {return fn();}
export function cleanup() { for(const stop of owned) stop(); owned.length=0; }
export function drain() {}
`;
fs.writeFileSync(runtime, runtimeSource);

function rawRead(kind, node, caller) {
  if (r3) return `N.value(${node})`;
  if (!pico) return alien ? `${node}()` : `${node}.value`;
  if (caller)
    return `N.${kind === "source" ? "readSource" : "readDerived"}(${caller},${node})`;
  return kind === "source" ? `${node}.value` : `N.pull(${node})`;
}
function write(node, value) {
  if (r3) return `N.assign(${node},${value})`;
  return pico
    ? `N.writeSource(${node},${value})`
    : alien
      ? `${node}(${value})`
      : `(${node}.value = ${value})`;
}
function own(handle) {
  return alien || r3 ? handle : `N.owned.push(${handle})`;
}

// These receivers are sources; the remaining named receivers are computeds.
const stockSources = {
  "sBench.ts": /./,
  "avoidable.ts": /^head$/,
  "broad.ts": /^head$/,
  "deep.ts": /^head$/,
  "diamond.ts": /^head$/,
  "triangle.ts": /^head$/,
  "unstable.ts": /^head$/,
  "repeated.ts": /^head$/,
  "mux.ts": /^h$/,
  "molBench.ts": /^(A|B)$/,
};
const stockDerived = {
  "avoidable.ts": /^computed[1-5]$/,
  "broad.ts": /^(current|current2|last)$/,
  "deep.ts": /^(c|current)$/,
  "diamond.ts": /^(x|sum)$/,
  "triangle.ts": /^(c|x|sum)$/,
  "unstable.ts": /^(double|inverse|current)$/,
  "repeated.ts": /^current$/,
  "mux.ts": /^(mux|x|splited\[i\])$/,
  "molBench.ts": /^[C-G]$/,
};

function prepareStock(file, source) {
  if (file === "deep.ts" || file === "triangle.ts") {
    source = source
      .replace(
        "let current = head as Computed<number>;",
        "let current = bridge.computed((ctx) => head.read(ctx) + 1);",
      )
      .replace("for (let i = 0;", "for (let i = 1;");
    if (file === "triangle.ts")
      source = source.replace(
        "return list.map",
        "return head.read(ctx) + list.map",
      );
  }
  if (file === "cellxBench.ts") {
    const start = source.indexOf("const s = {"),
      end = source.indexOf("};", start) + 1;
    assert(start >= 0 && end > start);
    const object = source.slice(start + "const s = ".length, end);
    source =
      source.slice(0, start) +
      "const s = i === layers ? " +
      object.replaceAll("m.prop", "firstSource.prop") +
      " : " +
      object +
      source.slice(end);
    source = source.replace(
      "const m = layer;",
      "const m = layer; const firstSource = start;",
    );
  }
  if (file === "dependencyGraph.ts") {
    const start = source.indexOf("function makeRow(");
    assert(start >= 0);
    source =
      source.replace(
        "const row = makeRow(",
        "const row = (l === 0 ? makeSourceRow : makeRow)(",
      ) +
      "\n" +
      source
        .slice(start)
        .replace("function makeRow(", "function makeSourceRow(");
  }
  if (file === "sBench.ts") {
    source = source
      .replace(
        /\{\s*read:\s*(\w+),\s*write:\s*(\w+)\s*\}\s*=\s*(sources\[[^\]]+\])/g,
        "$1 = $3, $2 = $3",
      )
      .replace(
        /\{\s*(?:read|write):\s*(\w+)\s*\}\s*=\s*(sources\[[^\]]+\])/g,
        "$1 = $2",
      );
  }
  return source;
}

function compile(file, source, checked = false) {
  source = prepareStock(file, source);
  const sf = ts.createSourceFile(
    file,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS,
  );
  const raw = (n) => n.getText(sf);
  function kind(node, expr) {
    const r = raw(expr);
    if (file === "cellxBench.ts")
      return r.startsWith("firstSource.") ? "source" : "derived";
    if (file === "dependencyGraph.ts") {
      if (["leaf", "readLeaves[i]"].includes(r)) return "derived";
      assert(["src", "first", "tail[i]"].includes(r), r);
      let scope = node;
      while (scope && !ts.isFunctionDeclaration(scope)) scope = scope.parent;
      return scope?.name?.text === "makeSourceRow" ? "source" : "derived";
    }
    if (stockSources[file]?.test(r)) return "source";
    assert(stockDerived[file]?.test(r), `${file}: unclassified read of ${r}`);
    return "derived";
  }
  function children(n) {
    let pos = n.getStart(sf),
      out = "";
    ts.forEachChild(n, (child) => {
      const start = child.getStart(sf);
      out += source.slice(pos, start) + emit(child);
      pos = child.end;
    });
    return out + source.slice(pos, n.end);
  }
  function callback(fn, effect = false) {
    assert(ts.isArrowFunction(fn), raw(fn));
    const args = pico ? fn.parameters.map((p) => p.name.text).join(",") : "";
    const body = emit(fn.body);
    if (!effect || ts.isBlock(fn.body)) return `(${args})=>${body}`;
    return `(${args})=>{ ${body}; }`;
  }
  function effect(fn) {
    if (
      ts.isCallExpression(fn.body) &&
      ts.isPropertyAccessExpression(fn.body.expression) &&
      fn.body.expression.name.text === "read"
    ) {
      const expr = fn.body.expression.expression,
        node = emit(expr);
      if (pico && kind(fn, expr) === "derived")
        return own(`N.retain(${node},N.noop)`);
      if (!alien && !pico) return own(`${node}.subscribe(N.noop)`);
    }
    const cb = callback(fn, true);
    return own(pico ? `N.retain(N.derived(${cb}),N.noop)` : `N.effect(${cb})`);
  }
  function batch(fn, stock) {
    assert(ts.isArrowFunction(fn) && ts.isBlock(fn.body));
    const statements = fn.body.statements;
    // Standalone writes commit synchronously on all three engines.
    if (
      stock &&
      statements.filter((s) => ts.isExpressionStatement(s)).length === 1 &&
      statements.every(
        (s) => ts.isExpressionStatement(s) || ts.isVariableStatement(s),
      )
    ) {
      return emit(fn.body);
    }
    const body = statements.map(emit).join("\n");
    if (r3) return `{ ${body} N.commit(); }`;
    return !pico && !alien
      ? `N.batch(()=>{${body}})`
      : `{ N.begin(); ${body} N.end(); }`;
  }
  // Pico installs a callback without delivering the initial value. Emit the
  // initial read at the attachment site and keep the native retain as the handle.
  function attachment(call, bind, exit, scoped = false) {
    const [target, fn] = call.arguments,
      node = emit(target);
    if (pico) {
      const listener = ts.isIdentifier(fn) ? fn.text : "onValue";
      const declaration = ts.isIdentifier(fn)
        ? ""
        : `const onValue=${emit(fn)};`;
      return `${declaration} ${bind}N.retain(${node},${listener}); ${listener}(N.pull(${node})); ${exit}`;
    }
    let operation;
    if (!alien) operation = `${node}.subscribe(${emit(fn)})`;
    else if (ts.isArrowFunction(fn)) {
      const result = fn.parameters[0].name.text;
      const body = ts.isBlock(fn.body)
        ? fn.body.statements.map(emit).join("\n")
        : emit(fn.body) + ";";
      operation = `N.effect(()=>{const ${result}=${node}(); ${body}})`;
    } else operation = `N.effect(()=>${emit(fn)}(${node}()))`;
    return scoped ? own(operation) + ";" : `${bind}${operation}; ${exit}`;
  }
  function isListen(n) {
    return (
      n &&
      ts.isCallExpression(n) &&
      ts.isIdentifier(n.expression) &&
      n.expression.text === "LISTEN"
    );
  }
  function emit(n) {
    if (ts.isReturnStatement(n) && isListen(n.expression))
      return (
        "{" + attachment(n.expression, "const handle=", "return handle;") + "}"
      );
    if (ts.isArrowFunction(n) && isListen(n.body))
      return `()=>{${attachment(n.body, "const handle=", "return handle;")}}`;
    if (
      ts.isVariableStatement(n) &&
      n.declarationList.declarations.length === 1
    ) {
      const decl = n.declarationList.declarations[0];
      if (isListen(decl.initializer))
        return attachment(
          decl.initializer,
          "const " + decl.name.text + "=",
          "",
        );
    }

    if (ts.isCallExpression(n)) {
      const callee = n.expression,
        args = n.arguments;
      if (ts.isIdentifier(callee)) {
        const name = callee.text,
          arg = (i) => emit(args[i]);
        switch (name) {
          case "SOURCE":
            return `N.source(${arg(0)})`;
          case "DERIVED":
            return `N.derived(${callback(args[0])})`;
          case "OWN_EFFECT":
            return effect(args[0]);
          case "OWN_LAZY":
            return pico ? own(`N.retain(${arg(0)})`) : "void 0";
          case "OWN_EAGER":
            return pico ? own(`N.retain(${arg(0)},N.noop)`) : "void 0";
          case "PEEK":
            return rawRead("source", arg(0));
          case "PULL":
            return rawRead("derived", arg(0));
          case "INPUT":
            return rawRead("source", arg(0), arg(1));
          case "DEP":
            return rawRead("derived", arg(0), arg(1));
          case "WRITE":
            return write(arg(0), arg(1));
          case "STOP":
            return pico ? `N.release(${arg(0)})` : `${arg(0)}()`;
          case "LISTEN":
            throw Error("Unlowered subscription at " + raw(n));
          case "OWN_LISTENER":
            return (
              "{" +
              attachment(n, "const handle=", "N.owned.push(handle);", true) +
              "}"
            );
          case "CHECK":
            return checked ? `count(${arg(0)})` : "void 0";
          case "DRAIN":
            return pico ? "N.drain()" : "void 0";
          case "BATCH":
            return batch(args[0], false);
        }
        if (file === "sBench.ts" && /^(get|s)[1-4]$/.test(name))
          return rawRead("source", name, arg(0));
        if (file === "sBench.ts" && name === "set1")
          return pico
            ? `if (set1.value !== ${arg(0)}) ${write("set1", arg(0))}`
            : write("set1", arg(0));
      }
      if (ts.isPropertyAccessExpression(callee)) {
        const obj = callee.expression,
          method = callee.name.text;
        if (method === "read")
          return rawRead(kind(n, obj), emit(obj), args[0] && emit(args[0]));
        if (method === "write") {
          const receiver = emit(obj),
            value = emit(args[0]);
          // mux writes zero to heads[0] repeatedly; the upstream test specifies
          // equality-preserving signal writes, while Pico writes unconditionally.
          if (pico && file === "mux.ts")
            return `if(${receiver}.value !== ${value}) ${write(receiver, value)}`;
          if (pico && file === "dependencyGraph.ts")
            return `if(${receiver}.value !== ${value}) ${write(receiver, value)}`;
          return write(receiver, value);
        }
        if (["framework", "bridge"].includes(raw(obj))) {
          if (method === "signal") return `N.source(${emit(args[0])})`;
          if (method === "computed") return `N.derived(${callback(args[0])})`;
          if (method === "effect") return effect(args[0]);
          if (method === "withBatch") return batch(args[0], true);
        }
      }
    }
    if (
      file === "sBench.ts" &&
      ts.isPropertyAccessExpression(n) &&
      n.name.text === "read"
    )
      return emit(n.expression);
    return children(n);
  }
  const generatedSource = `import * as N from ${quote(runtime)};\n${emit(sf)}`;
  const executable = ts.transpile(generatedSource, {
    removeComments: true,
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
  });
  assert(
    !/\.(read|write|computed|signal|withBatch)\(/.test(executable),
    `adapted operations in ${file}`,
  );
  if (!checked && file === "added.ts")
    assert(!/\bcount\(/.test(executable), "timed instrumentation");
  return generatedSource;
}

fs.writeFileSync(path.join(generated, "graphDefaults.ts"),
  'export { cases as graphCases, cases as idiomaticGraphCases } from "./timed";');
const response = fs.readFileSync(path.join(here, "response-batch.template.ts"), "utf8");
const template = responseOnly
  ? response + "\nexport const cases=[responseBatch];"
  : response + "\n" + fs.readFileSync(path.join(here, "added.template.ts"), "utf8");
for (const checked of [false, true])
  fs.writeFileSync(
    path.join(generated, checked ? "checked.ts" : "timed.ts"),
    compile("added.ts", template, checked),
  );
const stockFiles = new Set([
  "sBench.ts",
  "cellxBench.ts",
  "dependencyGraph.ts",
  ...Object.keys(stockDerived),
]);
const plugin = {
  name: "native-workloads",
  setup(build) {
    // graphBench accepts explicit cases. Keep its browser adapter defaults out
    // of this single-engine bundle as well.
    build.onResolve({ filter: /^\.\/graphOperations$/ }, args => {
      if (path.basename(args.importer) === "graphBench.ts") {
        return { path: path.join(generated, "graphDefaults.ts") };
      }
    });
    build.onLoad({ filter: /[/\\]benches[/\\].*\.ts$/ }, (args) => {
      const file = path.basename(args.path);
      if (responseOnly || !stockFiles.has(file)) return;
      const contents = compile(file, fs.readFileSync(args.path, "utf8"));
      fs.writeFileSync(path.join(generated, file), contents);
      return { contents, loader: "ts", resolveDir: path.dirname(args.path) };
    });
  },
};
const benches = path.join(core, "src/benches");
const entry = `
import * as N from "./runtime";
import {cases as timed} from "./timed";
import {cases as checked} from "./checked";
import {sbench} from ${quote(path.join(benches, "sBench"))};
import {kairoBench} from ${quote(path.join(benches, "kairoBench"))};
import {cellxbench} from ${quote(path.join(benches, "cellxBench"))};
import {dynamicBench} from ${quote(path.join(benches, "reactively/dynamicBench"))};
import {graphBench,checkGraphCase} from ${quote(path.join(benches, "graphBench"))};
import {promiseDelay} from ${quote(path.join(core, "src/util/asyncUtil"))};
export const name=${quote(engineName)};
const fw = {name, withBuild:N.withBuild, cleanup:N.cleanup, withBatch:fn=>{fn();N.drain();}};
const info = [{framework:fw,testPullCounts:true}];
const cases=timed.map((c,i)=>{
  if(c.name!==checked[i].name) throw Error("Mismatched fixtures");
  return {...c,build:(_,count)=>count ? checked[i].build(count):c.build()};
});
export function validate(){return cases.map(c=>({test:c.name,...checkGraphCase(fw,c)}));}
export async function run(log){
  ${responseOnly ? "" : `await promiseDelay(0); await sbench(fw,log); await promiseDelay(1000);
  await kairoBench(info,log); await cellxbench(info,log); await promiseDelay(1000);
  await dynamicBench(info,log); await promiseDelay(1000);`}
  await graphBench(info,log,cases);
}`;
fs.writeFileSync(path.join(generated, "entry.ts"), entry);
await esbuild.build({
  entryPoints: [path.join(generated, "entry.ts")],
  bundle: true,
  format: "esm",
  platform: "node",
  target: "es2022",
  outfile: path.join(out, "core.mjs"),
  plugins: [plugin],
});
