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

test("keeps input nodes ready on define and invalidateEnd while calcs stay invalidated", () => {
  const trace = traceForReplay({
    log: [
      { action: "define", reactId: "in1", type: "reactiveValuesKey", label: "input$x", value: " int 6" },
      { action: "define", reactId: "calc1", type: "observable", label: "doubled" },
      { action: "valueChange", reactId: "in1", value: " int 7" },
      { action: "invalidateStart", reactId: "in1" },
      { action: "invalidateStart", reactId: "calc1" },
      { action: "invalidateEnd", reactId: "in1" },
      { action: "invalidateEnd", reactId: "calc1" },
    ],
  });
  const atDefine = replayGraph(trace, 1);
  assert.equal(atDefine.states.get("in1"), "ready");
  assert.equal(atDefine.states.get("calc1"), "invalidated");
  assert.equal(atDefine.values.get("in1"), "int 6");

  const atInvalStart = replayGraph(trace, 4);
  assert.equal(atInvalStart.states.get("in1"), "invalidating");
  assert.equal(atInvalStart.states.get("calc1"), "invalidating");
  assert.equal(atInvalStart.values.get("in1"), "int 7");

  const atInvalEnd = replayGraph(trace, 6);
  assert.equal(atInvalEnd.states.get("in1"), "ready");
  assert.equal(atInvalEnd.states.get("calc1"), "invalidated");
});

test("tracks multi-context active edges and per-step isolated edges", () => {
  const trace = traceForReplay({
    log: [
      { action: "dependsOn", reactId: "calc", depOnReactId: "in1", ctxId: "ctx1" },
      { action: "isolateEnter", reactId: "calc", ctxId: "ctx2" },
      { action: "dependsOn", reactId: "calc", depOnReactId: "in1", ctxId: "ctx2" },
      { action: "isolateExit", reactId: "calc", ctxId: "ctx2" },
      { action: "dependsOnRemove", reactId: "calc", depOnReactId: "in1", ctxId: "ctx2" },
      { action: "dependsOnRemove", reactId: "calc", depOnReactId: "in1", ctxId: "ctx1" },
    ],
  });
  const edge = JSON.stringify(["in1", "calc"]);

  const step0 = replayGraph(trace, 0);
  assert.equal(step0.inactiveEdges.has(edge), false);
  assert.equal(step0.persistentActiveEdges.has(edge), true);
  assert.equal(step0.isolatedEdges.has(edge), false);

  const step2 = replayGraph(trace, 2);
  assert.equal(step2.inactiveEdges.has(edge), false);
  assert.equal(step2.persistentActiveEdges.has(edge), true);
  assert.equal(step2.isolatedEdges.has(edge), true);
  assert.equal(step2.isolatedNodes.has("calc"), true);

  const step3 = replayGraph(trace, 3);
  assert.equal(step3.inactiveEdges.has(edge), false);
  assert.equal(step3.persistentActiveEdges.has(edge), true);
  assert.equal(step3.isolatedEdges.has(edge), false);
  assert.equal(step3.isolatedNodes.has("calc"), false);

  const step5 = replayGraph(trace, 5);
  assert.equal(step5.inactiveEdges.has(edge), true);
  assert.equal(step5.persistentActiveEdges.has(edge), false);
  assert.equal(step5.isolatedEdges.has(edge), false);

  const isoOnlyTrace = traceForReplay({
    log: [
      { action: "isolateEnter", reactId: "calc", ctxId: "ctx1" },
      { action: "dependsOn", reactId: "calc", depOnReactId: "in1", ctxId: "ctx1" },
      { action: "isolateExit", reactId: "calc", ctxId: "ctx1" },
    ],
  });
  const whileIsolated = replayGraph(isoOnlyTrace, 1);
  assert.equal(whileIsolated.inactiveEdges.has(edge), false);
  assert.equal(whileIsolated.isolatedEdges.has(edge), true);
  assert.equal(whileIsolated.isolatedNodes.has("calc"), true);
  const afterExit = replayGraph(isoOnlyTrace, 2);
  assert.equal(afterExit.inactiveEdges.has(edge), true);
  assert.equal(afterExit.isolatedEdges.has(edge), false);
  assert.equal(afterExit.isolatedNodes.has("calc"), false);
});

test("exiting isolate preserves persistent dependency on same pair without ctxId", () => {
  const trace = traceForReplay({
    log: [
      { action: "dependsOn", reactId: "obs", depOnReactId: "src" },
      { action: "isolateEnter", reactId: "obs" },
      { action: "dependsOn", reactId: "obs", depOnReactId: "src" },
      { action: "dependsOn", reactId: "obs", depOnReactId: "extra" },
      { action: "isolateExit", reactId: "obs" },
    ],
  });
  const realEdge = JSON.stringify(["src", "obs"]);
  const tempEdge = JSON.stringify(["extra", "obs"]);

  const inside = replayGraph(trace, 3);
  assert.equal(inside.isolatedNodes.has("obs"), true);
  assert.equal(inside.persistentActiveEdges.has(realEdge), true);
  assert.equal(inside.isolatedEdges.has(realEdge), true);
  assert.equal(inside.isolatedEdges.has(tempEdge), true);

  const exited = replayGraph(trace, 4);
  assert.equal(exited.isolatedNodes.has("obs"), false);
  assert.equal(exited.persistentActiveEdges.has(realEdge), true);
  assert.equal(exited.isolatedEdges.has(realEdge), false);
  assert.equal(exited.inactiveEdges.has(realEdge), false);
  assert.equal(exited.inactiveEdges.has(tempEdge), true);
});

test("tracks silent cancellation (req(FALSE)) for non-input nodes and propagation", () => {
  const trace = traceForReplay({
    log: [
      { action: "define", reactId: "in1", type: "reactiveVal", label: "input$x" },
      { action: "define", reactId: "calc1", type: "observable", label: "filtered" },
      { action: "define", reactId: "out1", type: "observer", label: "output$tbl" },
      { action: "dependsOn", reactId: "calc1", depOnReactId: "in1", ctxId: "c1" },
      { action: "dependsOn", reactId: "out1", depOnReactId: "calc1", ctxId: "c2" },
      { action: "silentCancel", reactId: "in1" },
      { action: "enter", reactId: "calc1", ctxId: "c1" },
      { action: "silentCancel", reactId: "calc1", reason: "req(FALSE)" },
      { action: "exit", reactId: "calc1", ctxId: "c1" },
      { action: "enter", reactId: "out1", ctxId: "c2" },
      { action: "silentCancel", reactId: "out1" },
      { action: "exit", reactId: "out1", ctxId: "c2" },
      { action: "invalidateStart", reactId: "calc1" },
      { action: "enter", reactId: "calc1", ctxId: "c3" },
      { action: "exit", reactId: "calc1", ctxId: "c3" },
    ],
  });

  const atCalcCancel = replayGraph(trace, 8);
  assert.equal(atCalcCancel.states.get("in1"), "ready");
  assert.equal(atCalcCancel.states.get("calc1"), "cancelled");
  assert.deepEqual(atCalcCancel.cancelledInfo.get("calc1"), {
    origin: true,
    cause: undefined,
    reason: "req(FALSE)",
  });

  const atOutPropagated = replayGraph(trace, 11);
  assert.equal(atOutPropagated.states.get("out1"), "cancelled");
  assert.deepEqual(atOutPropagated.cancelledInfo.get("out1"), {
    origin: false,
    cause: "calc1",
    reason: undefined,
  });

  const atRecovery = replayGraph(trace, 14);
  assert.equal(atRecovery.states.get("calc1"), "ready");
  assert.equal(atRecovery.cancelledInfo.has("calc1"), false);
});
