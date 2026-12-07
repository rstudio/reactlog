import assert from "node:assert/strict";
import { test } from "node:test";

import { layoutGraph } from "./layout";
import { inferNodeGroups, sourceLocator, replayGraph, traceForReplay } from "./replay";

test("replays a dependency switch and can seek backward without changing the trace", () => {
  const trace = {
    trace_version: 1,
    log: [
      { action: "dependsOn", reactId: "calc", depOnReactId: "a" },
      { action: "dependsOnRemove", reactId: "calc", depOnReactId: "a" },
      { action: "dependsOn", reactId: "calc", depOnReactId: "b" },
    ],
  } as const;
  const edgeA = JSON.stringify(["a", "calc"]);
  const edgeB = JSON.stringify(["b", "calc"]);

  assert.deepEqual(replayGraph(trace, -1).inactiveEdges, new Set([edgeA, edgeB]));
  assert.deepEqual(replayGraph(trace, 0).inactiveEdges, new Set([edgeB]));
  assert.deepEqual(replayGraph(trace, 1).inactiveEdges, new Set([edgeA, edgeB]));
  assert.deepEqual(replayGraph(trace, 2).inactiveEdges, new Set([edgeA]));
  assert.deepEqual(replayGraph(trace, 0).inactiveEdges, new Set([edgeB]));
});

test("adapts legacy event aliases before replay", () => {
  const trace = traceForReplay({
    events: [
      { event: "dependsOn", edge_from: "input", edge_to: "result" },
      { event: "dependsOnRemove", edge_from: "input", edge_to: "result" },
      { event: "freeze", node_id: "input" },
    ],
  });
  const replay = replayGraph(trace, 2);
  assert.deepEqual(replay.inactiveEdges, new Set([JSON.stringify(["input", "result"])]));
  assert.equal(replay.states.get("input"), "frozen");
});

test("rejects unknown versions at the replay boundary", () => {
  assert.throws(
    () => traceForReplay({ trace_version: 2, log: [] }),
    /Unsupported Reactlog trace version/
  );
});

test("groups module-less nodes by the feature prefix in their names", () => {
  const nodes = [
    { id: "a", label: "input$viz_xvar" },
    { id: "b", label: "input$viz_yvar" },
    { id: "c", label: "output$ui_viz_type" },
    { id: "d", label: "reactive({ input$viz_xvar; input$viz_yvar; input$dataset })" },
    { id: "e", label: "observe({ sendData() })" },
    { id: "f", label: "input$dataset" },
    { id: "g", label: "input$reg_run" },
    { id: "h", label: "input$viz_color", module: "plots" },
  ];
  const groups = inferNodeGroups(nodes, [{ from: "a", to: "e" }, { from: "f", to: "d" }]);
  assert.deepEqual(Object.fromEntries(groups), { a: "viz", b: "viz", c: "viz", d: "viz", e: "viz" });
});

test("ranks connected nodes left to right and packs the rest beside them", () => {
  const ids = ["a", "b", "c", ...Array.from({ length: 40 }, (_, i) => `lone${i}`)];
  const layout = layoutGraph(ids, [{ from: "a", to: "b" }, { from: "b", to: "c" }], { width: 280, height: 64 });
  const at = (id: string) => layout.positions.get(id)!;
  assert.ok(at("a").x < at("b").x && at("b").x < at("c").x);
  assert.equal(at("a").y, at("c").y);
  assert.equal(layout.positions.size, ids.length);
  assert.equal(new Set([...layout.positions.values()].map(p => `${p.x},${p.y}`)).size, ids.length);
  assert.ok(layout.width / layout.height > 0.5 && layout.width / layout.height < 4);
  assert.equal(layout.routes.size, 2);
});

test("finds a node's code from its label when the log has no line numbers", () => {
  const locate = sourceLocator({
    "a/server.R": "output$plot <- renderPlot({\n  hist(x())\n})\n.total <- reactive({\n  rows <- input$rows\n  sum(rows)\n})\n",
    "b/tools.R": "observeEvent(input$go, {\n  run()\n})\nobserveEvent(input[[id]], {})\nobserveEvent(input[[id]], {})\n",
  });
  assert.deepEqual(locate("output$plot"), { file: "a/server.R", line: 1 });
  assert.deepEqual(locate("reactive({\n    rows <- input$rows\n    sum(rows)\n})"), { file: "a/server.R", line: 4 });
  assert.deepEqual(locate("observeEvent(input$go)"), { file: "b/tools.R", line: 1 });
  assert.equal(locate("observeEvent(input[[id]])"), null);
  assert.equal(locate("output$missing"), null);
});

test("lays many inputs of one node out as a grid, not one tall column", () => {
  const ids = ["sum", ...Array.from({ length: 30 }, (_, i) => "in" + i)];
  const edges = ids.slice(1).map(from => ({ from, to: "sum" }));
  const layout = layoutGraph(ids, edges, { width: 200, height: 40 });
  const columns = new Set(ids.slice(1).map(id => layout.positions.get(id)!.x));
  assert.ok(columns.size > 1 && columns.size <= 6);
  assert.ok(layout.width > layout.height);
  assert.ok([...columns].every(x => x < layout.positions.get("sum")!.x));
  const spots = new Set(ids.map(id => { const p = layout.positions.get(id)!; return p.x + "," + p.y; }));
  assert.equal(spots.size, ids.length);
  assert.equal(layout.routes.size, edges.length);
});
