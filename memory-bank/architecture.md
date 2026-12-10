---
title: "Architecture"
description: "How reactlog fits together: Shiny's recorded log, the R functions that inject it into an HTML template, and the JavaScript app that replays it as a cytoscape graph. Start here before working in R/ or srcts/."
---

# Architecture

R package paths below are relative to `pkg-r/`. JavaScript source paths are relative to the repository root.

The report UI lives in `viewer/`. Both packages embed the same HTML, CSS and JavaScript in their output. Run `npm run build-report` at the repository root to update the installed assets in both packages.

### Large graphs in the report viewer

`viewer/reactlog.ts` treats a log with `LARGE_GRAPH_NODE_COUNT` (200) or more nodes differently, so that dense apps stay readable:

- `init()` hides unused nodes (`unusedNodeIds`: no edge and never ran). The `#btn-unused-nodes` button toggles them.
- `inferNodeGroups()` in `viewer/replay.ts` sets `node.group` from name prefixes (`input$viz_xvar` gives `viz`) for nodes with no Shiny module. `nodeGroup(n)` returns the module or the group; rendering uses it wherever it draws boxes.
- Inferred groups start in `autoCollapsedGroups`. They are drawn collapsed only while the scoped node count is at least 200 (`autoCollapseActive`), so a single interaction still shows real nodes.

Small graphs take none of these paths.

Every report opens in "Auto highlight" at the last user mark, the first idle point if there are no marks, or step zero if there are neither. `autoHighlightNode()` returns the first node that started invalidating or calculating in the current burst and holds it until that node's `invalidateEnd` or `exit`. `renderGraph()` dims the other nodes and keeps their state colour. Node and module hover updates run once per animation frame. Browser tests live in `pkg-py/tests/test_graph.py`.

### Graph layout in the report viewer

`viewer/layout.ts` places every node with [dagre](https://github.com/dagrejs/dagre) (`rankdir: LR`), which esbuild bundles into `reactlog.js`. It has no DOM code, so `viewer/replay.test.ts` tests it under Node.

- `layoutGraph()` splits the graph into connected parts, ranks each part with dagre, and packs the parts into columns. Nodes with no edge fill a grid. Dagre alone would stack all unconnected parts in one very tall column.
- Inside one part, end nodes that share the same neighbours (for example 30 inputs read by one reactive) become a "fan": a grid a few columns wide that dagre sees as one node. This keeps the graph wide instead of tall. An edge from an inner column of a fan runs along the gap under its row.
- `layoutBoxes()` handles module and group boxes in two levels: each box is laid out on its own, then the boxes are laid out with the unboxed nodes as large nodes. Dagre's own compound mode is not used because it throws on real logs (tried with dagre 0.8.5 and `@dagrejs/dagre` 3.1.4).
- An edge that crosses a box border follows dagre's route between the boxes, then runs along a free lane at the top or bottom of the box and drops into the gap beside its node. This keeps it off other nodes.
- `renderGraph()` gets the layout through `cachedLayout()`. Nodes with a later `define` event keep their layout positions and appear white without a state label until that step. `edgePath()` turns a route into a curve.
- Collapsed tiles are unboxed nodes. The App box is a frame around the whole graph, so module boxes sit inside it.

### App code in the report viewer

`reactlogData.sources` maps file names to code. `reactlog_render(source_file=)` fills it from files and directories (`read_sources()`), plus files the log's `srcfile` fields name. In the viewer, `linkNodesToSources()` gives each node a `source_file` and `line`: from the `srcref` that Shiny logs on `createContext` (matched to a node by the later `enter` event with the same `ctxId`), or, when the log has none, from `sourceLocator()` in `viewer/replay.ts`, which finds a node's label in the code and accepts only a single match. A log recorded without `options(keep.source = TRUE)` has no `srcref`.

## R and Python entry points

R checks the log version, filters by session through `reactlog_write()`, and embeds the JSON in the shared template. `reactlog_show()` opens the resulting HTML file. Shiny's live endpoint and iframe module serve the same self-contained file from `reactlog_render()`.

Python's `load_reactlog_json()` prepares a saved trace. `format_reactlog_html()` embeds it with the same viewer and optional source and video controls. The TypeScript viewer also reads raw event arrays from R and from its JSON import menu.

The cross-language Chromium test in `tests/test_report_parity.py` opens output from both installed packages. The pkgdown demo uses the R renderer with the cranwhales sample log.

`reactlog_record()` runs a local Shiny app in a child R process and connects to a dedicated Chrome profile through Chromote. It combines browser actions with the selected Shiny session's log and aligns their timestamps with the first captured video frame. FFmpeg encodes the Chrome frames as a WebM beside the report.

## Original Cytoscape viewer (`srcts/`)

Entry point is `srcts/index.ts`, which wires DOM elements from `reactlog.html` to the modules below on page load.

- `log/initStep.ts` runs first on import. It takes `window.__APP_DATA__` (or `window.log` from `defaultLog.js`) and gives each entry `step = index`. `log/logStates.ts` lists every log `action` and its TypeScript types.
- `rlog.ts` is a shared mutable singleton (also `window._reactlog`) holding the log, the cytoscape instance, the `GraphAtStep`, and `curTick`. Most modules read and write state through it.
- `graph/Graph.ts` is the graph state built by applying log entries in order with `addEntry()`: nodes, edges, ghost edges, statuses, family-tree queries, filtering.
- `graph/GraphAtStep.ts` is the time-travel layer. It indexes special steps (idle, output calc, user marks, async) and rebuilds a `Graph` for any step by replaying the log from the start (`rawGraphAtStep`; the cache is commented out). `displayAtStep()` pushes the result into cytoscape.
- `updateGraph/` holds the navigation actions (next/prev step, idle, output calc, user mark, search, hover/sticky filter). They all end in `atTick()`, which redraws the graph, progress bar and log entry panel.
- `cyto/` has cytoscape setup, styles and event handlers. `layout/` has DOM pieces (keyboard shortcuts, progress bar, log entry panel).

## Fast JS dev loop without Shiny

`inst/reactlog/reactlog.html` loads `defaultLog.js` (which sets `window.log = [...]`) and then the bundle. Open that HTML file directly in a browser after building. To try a different log, copy one of `inst/log-files/log-*.js` over `inst/reactlog/defaultLog.js`.

## Deep dives

| Doc | Covers |
| --- | --- |
| [logFormat.md](logFormat.md) | Every log action and its fields, the `version` attribute, how Shiny records entries |
| [graphReplay.md](graphReplay.md) | `Graph` / `GraphAtStep`, node and edge status, filtering, the cytoscape diff and layout |
| [viewerUi.md](viewerUi.md) | Page DOM, navigation actions, keyboard shortcuts, timeline, status panel |
| [shinyIntegration.md](shinyIntegration.md) | How shiny calls reactlog, the `/reactlog` endpoint, the module, tests |
| [jsBuild.md](jsBuild.md) | npm / esbuild / TypeScript toolchain, lint, the pre-commit hook |
| [ciAndRelease.md](ciAndRelease.md) | GitHub Actions, the pkgdown site, CRAN release files |
