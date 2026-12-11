import type { ReactlogData } from "./types";

export const TRACE_VERSION = 1;

export interface TraceEvent {
  readonly action: string;
  readonly reactId?: string | null;
  readonly depOnReactId?: string | null;
  readonly type?: string;
  readonly value?: unknown;
  readonly isolate?: boolean;
  readonly silentCancel?: boolean;
  readonly cancelled?: boolean;
  readonly reason?: string;
  readonly propagatedFrom?: string;
  readonly error?: string;
  readonly time?: number;
  readonly time_sec?: number;
  readonly ctxId?: string | number;
  readonly session?: string | null;
  readonly invalidated_node_ids?: readonly string[];
}

export interface ReactlogTrace {
  readonly trace_version: typeof TRACE_VERSION;
  readonly log: readonly TraceEvent[];
  readonly sourceIds?: readonly string[];
}

export function checkTraceVersion(version: unknown) {
  if (version !== undefined && version !== TRACE_VERSION) {
    throw new Error(`Unsupported Reactlog trace version: ${String(version)}`);
  }
}

const SOURCE_TYPES = new Set([
  "input",
  "reactiveval",
  "reactivevalueskey",
  "reactivevaluesnames",
  "reactivevaluesaslist",
  "reactivevaluesaslistall",
]);

function isSourceType(type?: string, id?: string | null) {
  if (type && SOURCE_TYPES.has(type.toLowerCase())) return true;
  return Boolean(id && (id.startsWith("input:") || id.startsWith("input$")));
}

export function traceForReplay(report: ReactlogData): ReactlogTrace {
  checkTraceVersion(report.trace_version);
  const events = report.events ?? report.log ?? report.entries ?? [];
  const sourceIds = (report.nodes ?? [])
    .filter(n => n.role === "source" || n.type === "input")
    .map(n => n.id);
  return {
    trace_version: TRACE_VERSION,
    sourceIds,
    log: events.map(event => ({
      ...event,
      action: event.action || event.event || "unknown",
      reactId: event.edge_to || event.node_id || event.reactId || event.id,
      depOnReactId: event.edge_from || event.dependsOn || event.depOnReactId,
      type: event.type || event.node_type,
      value: event.value,
      isolate: event.isolate,
      silentCancel: event.silentCancel,
      cancelled: event.cancelled,
      reason: event.reason,
      propagatedFrom: event.propagatedFrom,
    })),
  };
}

type NodeState = "calculating" | "invalidating" | "invalidated" | "ready" | "frozen" | "error" | "cancelled";

export function isSilentCancelEvent(
  action?: string,
  event?: { silentCancel?: boolean; cancelled?: boolean }
): boolean {
  return (
    action === "silentCancel" ||
    action === "reqCancel" ||
    action === "earlyReturn" ||
    Boolean(event?.silentCancel || event?.cancelled)
  );
}

export function reactiveEventState(action?: string, error?: unknown, silentCancel?: boolean): NodeState | null {
  if (typeof error === "string" || action === "outputError") return "error";
  if (silentCancel || action === "silentCancel" || action === "reqCancel" || action === "earlyReturn") {
    return "cancelled";
  }
  switch (action) {
    case "enter":
    case "execStart":
    case "wouldEvaluate":
    case "recalculate":
    case "render":
    case "output":
      return "calculating";
    case "invalidateStart":
      return "invalidating";
    case "invalidateEnd":
    case "invalidate":
    case "propagate":
    case "define":
      return "invalidated";
    case "exit":
    case "execEnd":
    case "ordered":
    case "outputUpdated":
    case "valueChange":
    case "inputChange":
    case "assumeValue":
      return "ready";
    default:
      return null;
  }
}

function dependencyKey(event: TraceEvent): string | undefined {
  if (event.depOnReactId && event.reactId) {
    return JSON.stringify([event.depOnReactId, event.reactId]);
  }
}

function addToMapSet(map: Map<string, Set<string>>, key: string, value: string) {
  let set = map.get(key);
  if (!set) {
    set = new Set();
    map.set(key, set);
  }
  set.add(value);
}

export interface CancelInfo {
  readonly origin: boolean;
  readonly cause?: string;
  readonly reason?: string;
}

export function replayGraph(trace: ReactlogTrace, step: number) {
  checkTraceVersion(trace.trace_version);
  const states = new Map<string, NodeState>();
  const starts = new Map<string, number>();
  const calculationTimes = new Map<string, number>();
  const values = new Map<string, string>();
  const cancelledInfo = new Map<string, CancelInfo>();
  const frozen = new Set<string>();
  const sourceNodes = new Set<string>(trace.sourceIds ?? []);
  const allEdges = new Set<string>();
  const persistentEdges = new Map<string, Set<string>>();
  const isolatedEdgeContexts = new Map<string, Set<string>>();
  const isolatedByCtx = new Map<string, Set<string>>();
  const isolatedByTarget = new Map<string, Set<string>>();
  const upstreamByTarget = new Map<string, Set<string>>();
  const isolateDepth = new Map<string, number>();
  const nodeIsolateCount = new Map<string, number>();

  for (const event of trace.log) {
    if (event.reactId && isSourceType(event.type, event.reactId)) {
      sourceNodes.add(event.reactId);
    }
    if (event.action === "dependsOn") {
      const edge = dependencyKey(event);
      if (edge) allEdges.add(edge);
    }
  }

  for (let i = 0; i <= step && i < trace.log.length; i++) {
    const event = trace.log[i]!;
    const { action, reactId } = event;
    const sessKey = JSON.stringify([event.session ?? null, "__session__"]);
    const nodeKey = JSON.stringify([event.session ?? null, reactId ?? "__session__"]);
    const ctxKey = event.ctxId !== undefined
      ? JSON.stringify([event.session ?? null, event.ctxId])
      : "__default__";
    if (action === "isolateEnter") {
      isolateDepth.set(nodeKey, (isolateDepth.get(nodeKey) ?? 0) + 1);
      if (reactId) nodeIsolateCount.set(reactId, (nodeIsolateCount.get(reactId) ?? 0) + 1);
    } else if (action === "isolateExit") {
      isolateDepth.set(nodeKey, Math.max(0, (isolateDepth.get(nodeKey) ?? 0) - 1));
      if (reactId) {
        const nextCount = Math.max(0, (nodeIsolateCount.get(reactId) ?? 0) - 1);
        if (nextCount === 0) nodeIsolateCount.delete(reactId);
        else nodeIsolateCount.set(reactId, nextCount);
      }
      if (event.ctxId !== undefined) {
        const edges = isolatedByCtx.get(ctxKey);
        if (edges) {
          for (const edge of edges) isolatedEdgeContexts.get(edge)?.delete(ctxKey);
          isolatedByCtx.delete(ctxKey);
        }
      } else if (reactId) {
        const edges = isolatedByTarget.get(reactId);
        if (edges) {
          for (const edge of edges) isolatedEdgeContexts.get(edge)?.clear();
          isolatedByTarget.delete(reactId);
        }
      } else {
        const edges = isolatedByCtx.get("__default__");
        if (edges) {
          for (const edge of edges) isolatedEdgeContexts.get(edge)?.delete("__default__");
          isolatedByCtx.delete("__default__");
        }
      }
    }

    const time = event.time_sec ?? event.time;
    if (reactId && time !== undefined && (action === "enter" || action === "exit")) {
      const context = JSON.stringify([event.session, reactId, event.ctxId]);
      if (action === "enter") {
        starts.set(context, time);
        calculationTimes.delete(reactId);
      } else {
        const start = starts.get(context);
        if (start !== undefined) calculationTimes.set(reactId, time - start);
        starts.delete(context);
      }
    }

    if (
      reactId &&
      event.value !== undefined &&
      event.value !== null &&
      (action === "define" || action === "valueChange" || action === "inputChange" || action === "assumeValue")
    ) {
      values.set(reactId, String(event.value).trim());
    }

    const state = reactiveEventState(action, event.error, isSilentCancelEvent(action, event));
    if (state) {
      for (const target of event.invalidated_node_ids ?? [reactId]) {
        if (!target) continue;
        if (state === "cancelled" && sourceNodes.has(target)) continue;
        const resolved = (action === "define" || action === "invalidateEnd") && sourceNodes.has(target)
          ? "ready"
          : state;
        if (resolved === "invalidating" || resolved === "invalidated" || resolved === "cancelled") {
          calculationTimes.delete(target);
        }
        const prev = states.get(target);
        if (action === "exit" && resolved === "ready" && (prev === "error" || prev === "cancelled")) continue;
        states.set(target, resolved);
        if (resolved === "cancelled") {
          let cause = event.propagatedFrom;
          if (!cause) {
            for (const up of upstreamByTarget.get(target) ?? []) {
              if (states.get(up) === "cancelled") {
                cause = up;
                break;
              }
            }
          }
          cancelledInfo.set(target, {
            origin: !cause,
            cause,
            reason: event.reason ?? (!cause ? "req(FALSE)" : undefined),
          });
        } else {
          cancelledInfo.delete(target);
        }
      }
    }
    if (reactId && action === "freeze") frozen.add(reactId);
    if (reactId && action === "thaw") frozen.delete(reactId);
    if (action === "dependsOnRemove" || action === "dependsOn") {
      const edge = dependencyKey(event);
      if (!edge) continue;
      if (action === "dependsOnRemove") {
        if (event.ctxId !== undefined) {
          isolatedEdgeContexts.get(edge)?.delete(ctxKey);
          persistentEdges.get(edge)?.delete(ctxKey);
        } else if (event.isolate || (isolatedEdgeContexts.get(edge)?.size ?? 0) > 0) {
          isolatedEdgeContexts.get(edge)?.clear();
        } else {
          persistentEdges.get(edge)?.clear();
        }
      } else {
        const isIsolated = Boolean(
          event.isolate ||
          (isolateDepth.get(nodeKey) ?? 0) > 0 ||
          (isolateDepth.get(sessKey) ?? 0) > 0
        );
        if (event.depOnReactId && reactId) {
          addToMapSet(upstreamByTarget, reactId, event.depOnReactId);
        }
        if (isIsolated) {
          addToMapSet(isolatedEdgeContexts, edge, ctxKey);
          addToMapSet(isolatedByCtx, ctxKey, edge);
          if (reactId) addToMapSet(isolatedByTarget, reactId, edge);
        } else {
          addToMapSet(persistentEdges, edge, ctxKey);
        }
      }
    }
  }

  const inactiveEdges = new Set<string>();
  const isolatedEdges = new Set<string>();
  const persistentActiveEdges = new Set<string>();
  for (const edge of allEdges) {
    const hasPersistent = (persistentEdges.get(edge)?.size ?? 0) > 0;
    const hasIsolated = (isolatedEdgeContexts.get(edge)?.size ?? 0) > 0;
    if (hasPersistent) persistentActiveEdges.add(edge);
    if (hasIsolated) isolatedEdges.add(edge);
    if (!hasPersistent && !hasIsolated) inactiveEdges.add(edge);
  }

  const isolatedNodes = new Set<string>();
  for (const [id, count] of nodeIsolateCount) {
    if (count > 0) isolatedNodes.add(id);
  }

  for (const id of frozen) states.set(id, "frozen");
  return {
    states,
    inactiveEdges,
    isolatedEdges,
    persistentActiveEdges,
    isolatedNodes,
    calculationTimes,
    values,
    cancelledInfo,
  };
}

const GENERIC_NAME_TOKENS = new Set(["ui", "dl", "modal", "help"]);
const MIN_GROUP_SIZE = 4;

function namePrefix(name: string): string | null {
  const tokens = name.split(/[_.-]/).filter(Boolean);
  while (tokens.length > 1 && GENERIC_NAME_TOKENS.has(tokens[0]!)) tokens.shift();
  return tokens.length > 1 ? tokens[0]! : null;
}

function mostCommon(values: Iterable<string | null | undefined>): string | null {
  const counts = new Map<string, number>();
  let best: string | null = null;
  for (const value of values) {
    if (!value) continue;
    const count = (counts.get(value) ?? 0) + 1;
    counts.set(value, count);
    if (best === null || count > counts.get(best)!) best = value;
  }
  return best;
}

// Apps without Shiny modules still name their inputs and outputs by feature
// (`input$viz_xvar`, `output$viz_plot`). Use that prefix to group nodes so a
// large graph can be collapsed. Nodes that already have a module are skipped.
export function inferNodeGroups(
  nodes: readonly { id: string; label?: string; module?: string }[],
  edges: readonly { from: string; to: string }[]
): Map<string, string> {
  const groups = new Map<string, string>();
  const unnamed: string[] = [];
  for (const node of nodes) {
    if (node.module) continue;
    const names = [...String(node.label ?? node.id).matchAll(/\b(?:input|output)\$([\w.-]+)/g)];
    const group = mostCommon(names.map(match => namePrefix(match[1]!)));
    if (group) groups.set(node.id, group);
    // A shared name such as `input$dataset` stays outside every group.
    else if (!names.length) unnamed.push(node.id);
  }
  const neighbours = new Map<string, string[]>();
  for (const { from, to } of edges) {
    neighbours.set(from, [...(neighbours.get(from) ?? []), to]);
    neighbours.set(to, [...(neighbours.get(to) ?? []), from]);
  }
  const named = new Map(groups);
  for (const id of unnamed) {
    const group = mostCommon((neighbours.get(id) ?? []).map(other => named.get(other)));
    if (group) groups.set(id, group);
  }
  const sizes = new Map<string, number>();
  groups.forEach(group => sizes.set(group, (sizes.get(group) ?? 0) + 1));
  groups.forEach((group, id) => { if (sizes.get(group)! < MIN_GROUP_SIZE) groups.delete(id); });
  return groups;
}

const squash = (text: string) => text.replace(/\s+/g, "").replace(/'/g, '"');

// A log recorded without source references still labels most nodes with their
// own code. Use that to find where a node is defined in the app's source files.
// Returns a lookup that gives a location only when the label matches one place.
export function sourceLocator(sources: Record<string, string>) {
  const lines: { file: string; line: number; text: string }[] = [];
  const byText = new Map<string, number[]>(), byTarget = new Map<string, number[]>();
  const add = (map: Map<string, number[]>, key: string, index: number) => map.set(key, [...(map.get(key) ?? []), index]);
  Object.entries(sources).forEach(([file, code]) => String(code).split("\n").forEach((raw, i) => {
    const text = squash(raw);
    if (!text || text.startsWith("#")) return;
    add(byText, text, lines.length);
    const assign = text.search(/<-|=/);
    if (assign > 0) add(byTarget, text.slice(0, assign), lines.length);
    lines.push({ file, line: i + 1, text });
  }));
  const calls = new Map<string, number[]>();
  const withCall = (name: string) => {
    if (!calls.has(name)) calls.set(name, lines.flatMap((l, i) => l.text.includes(name) ? [i] : []));
    return calls.get(name)!;
  };

  return (label: string): { file: string; line: number } | null => {
    const [first = "", ...rest] = String(label).split("\n");
    const head = squash(first), call = head.slice(0, head.indexOf("(") + 1);
    const body = rest.map(squash).find(text => text.length >= 8 && !text.includes("..."));
    let hits: number[];
    if (call && body) {
      // A block such as `reactive({ ... })`: its first full line, with the call just above it.
      hits = (byText.get(body) ?? []).flatMap(i => {
        for (let up = i - 1; up >= Math.max(0, i - 3); up--) if (lines[up]!.text.includes(call)) return [up];
        return [];
      });
    } else if (call) {
      hits = withCall(call).filter(i => lines[i]!.text.includes(head.replace(/\)$/, "")));
    } else {
      hits = byTarget.get(head) ?? [];
    }
    const found = [...new Set(hits)];
    return found.length === 1 ? { file: lines[found[0]!]!.file, line: lines[found[0]!]!.line } : null;
  };
}
