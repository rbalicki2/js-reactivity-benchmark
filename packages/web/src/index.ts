import {
  formatPerfResult,
  formatBenchmarkResult,
  PerfResult,
  perfResultHeaders,
  runTests,
  graphBench,
  frameworkInfo,
} from "js-reactivity-benchmark/src/index";

let data: PerfResult[] = [];

const pre = document.querySelector("pre")!;
function logLine(line: string): void {
  pre.innerText += line + "\n";
}

function logPerfResult(result: PerfResult): void {
  data.push(result);
  logLine(formatBenchmarkResult(result, (time) => time.toString()));
}

function graph() {
  document.querySelector("table")?.remove();

  const tests = [...new Set(data.map((d) => d.test))];
  const frameworks = [...new Set(data.map((d) => d.framework))];

  const table = document.createElement("table");
  table.style.width = "1100px";
  table.style.fontFamily = "sans-serif";
  table.style.fontSize = "12px";

  const colgroup = document.createElement("colgroup");
  {
    const col = document.createElement("col");
    col.style.width = "200px";
    colgroup.appendChild(col);
  }
  {
    const col = document.createElement("col");
    col.style.width = "100px";
    colgroup.appendChild(col);
  }
  {
    const col = document.createElement("col");
    col.style.width = "800px";
    colgroup.appendChild(col);
  }

  table.appendChild(colgroup);
  const tbody = document.createElement("tbody");
  table.appendChild(tbody);

  const colors = [
    "fb2c36", // red-500
    "ff6900", // orange-500
    "fd9a00", // amber-500
    "efb100", // yellow-500
    "7ccf00", // lime-500
    "00c951", // green-500
    "00bc7d", // emerald-500
    "00bba7", // teal-500
    "00b8db", // cyan-500
    "00a6f4", // sky-500
    "2b7fff", // blue-500
    "615fff", // indigo-500
    "8e51ff", // violet-500
    "ad46ff", // purple-500
    "e12afb", // fuchsia-500
    "f6339a", // pink-500
    "ff2056", // rose-500
  ];

  const groupedData: {
    [key: string]: {
      [key: string]: number | null;
    };
  } = {};
  for (const row of data) {
    if (!groupedData[row.test]) {
      groupedData[row.test] = {};
    }
    groupedData[row.test][row.framework] = row.time;
  }
  for (const test of tests) {
    const maxTime = Math.max(...Object.values(groupedData[test]).map((time) => time ?? 0));
    let first = true;
    for (const frameworkIndex in frameworks) {
      const framework = frameworks[frameworkIndex];
      const tr = document.createElement("tr");
      if (first) {
        const td = document.createElement("td");
        td.rowSpan = frameworks.length;
        td.innerText = test;
        tr.appendChild(td);
        first = false;
      }
      {
        const td = document.createElement("td");
        td.innerText = framework;
        tr.appendChild(td);
      }
      {
        const td = document.createElement("td");
        const time = groupedData[test][framework];
        if (time === null) {
          td.innerText = "skipped";
        } else if (time !== undefined) {
          const bar = document.createElement("span");
          bar.style.display = "inline-block";
          bar.style.backgroundColor = "#" + colors[frameworkIndex];
          bar.style.width = Math.max(1, Math.floor((635 * time) / maxTime)) + "px";
          bar.style.height = "14px";
          td.append(bar, " " + time.toPrecision(3) + " ms");
        }
        tr.appendChild(td);
      }

      tbody.appendChild(tr);
    }
  }
  pre.after(table);
}

async function main(group?: "graph-operations") {
  const actions =
    document.querySelectorAll<HTMLButtonElement>("button[data-run]");
  if (Array.from(actions).some((button) => button.disabled)) return;
  actions.forEach((button) => {
    button.disabled = true;
  });
  try {
    data = [];
    pre.innerText = "";
    document.querySelector("table")?.remove();
    logLine(formatPerfResult(perfResultHeaders()));
    const run = group === "graph-operations" ? graphBench : runTests;
    await run(frameworkInfo, logPerfResult);
  } finally {
    actions.forEach((button) => {
      button.disabled = false;
    });
  }
}

(window as any).main = main;
(window as any).graph = graph;
