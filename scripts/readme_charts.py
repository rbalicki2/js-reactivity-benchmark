"""Render the published results as horizontal bar charts in the repository README."""

from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
# Keep the colors from the original benchmark README for its ten libraries.
COLORS = {
    "Alien Signals": "fb2c36", "Angular Signals": "ff6900", "Preact Signals": "fd9a00",
    "Reactively": "efb100", "s-js": "7ccf00", "SolidJS": "00c951",
    "Svelte v5": "00bc7d", "amadeus-it-group/tansu": "00bba7",
    "Vue": "00b8db", "x-reactivity": "00a6f4",
    "Compostate": "2b7fff", "MobX": "ad46ff", "pico-js": "615fff",
    "Pota": "e12afb", "r3": "8e51ff",
}
FEATURED = {
    "createSignals": "Create signals",
    "diamond": "Diamond graph",
    "reorder 100": "Reverse 100 inputs",
    "repeatedBatchWrites 100": "Batch 100 writes",
    "projectedField rare 100": "Shared field, 100 readers",
}


def chart_table(libraries, workloads):
    rows = ['<table>', '<tr><th>Workload</th><th>Library</th><th>Median time</th><th>Milliseconds</th></tr>']
    for name, cells in workloads:
        timings = [None if cell in ("unsupported", "failed check") else float(cell) for cell in cells]
        longest = max((time for time in timings if time is not None), default=0)
        for index, (library, cell, time) in enumerate(zip(libraries, cells, timings)):
            title = f'<td rowspan="{len(libraries)}">{escape(FEATURED.get(name, name))}</td>' if index == 0 else ""
            bar = ""
            if time is not None and time > 0:
                width = max(1, round(360 * time / longest))
                bar = f'<img src="pngs/{COLORS[library]}.png" alt="" width="{width}" height="14">'
            rows.append(f'<tr>{title}<td>{escape(library)}</td><td>{bar}</td><td>{escape(cell)}</td></tr>')
    return "\n".join([*rows, "</table>"])


def charts(report):
    # The two generated full reports use the same matrix, units and display precision.
    _, body = report.read_text().split("Workload (ms) | ", 1)
    header, separator, *rows = body.strip().splitlines()
    libraries = header.split(" | ")
    if len(separator.split(" | ")) != len(libraries) + 1:
        raise ValueError(f"Invalid header in {report}")
    workloads = {}
    for row in rows:
        name, *cells = row.split(" | ")
        if name in workloads or len(cells) != len(libraries):
            raise ValueError(f"Invalid workload row in {report}: {name}")
        workloads[name] = cells
    featured = chart_table(libraries, [(name, workloads[name]) for name in FEATURED])
    sections = [featured]
    for label, items in (("original", list(workloads.items())[:20]), ("additional", list(workloads.items())[20:])):
        rest = [(name, cells) for name, cells in items if name not in FEATURED]
        if rest:
            sections.append(f"<details><summary>Show {len(rest)} more {label} workloads</summary>\n\n"
                            + chart_table(libraries, rest) + "\n\n</details>")
    return "\n\n".join(sections)


def update_readme(out):
    readme = ROOT / "README.md"
    text = readme.read_text()
    for marker, filename in (("adapter", "adapters.md"), ("native", "native.md")):
        start, end = f"<!-- {marker}:start -->", f"<!-- {marker}:end -->"
        before, remainder = text.split(start, 1)
        _, after = remainder.split(end, 1)
        text = before + start + "\n\n" + charts(out / filename) + "\n\n" + end + after
    readme.write_text(text)


if __name__ == "__main__":
    update_readme(ROOT / "results/published")
