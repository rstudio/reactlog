import type { ReactlogData } from "./types";

export const TRACE_VERSION = 1;

export interface TraceEvent {
  readonly action: string;
  readonly reactId?: string | null;
  readonly depOnReactId?: string | null;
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
}

export function checkTraceVersion(version: unknown) {
  if (version !== undefined && version !== TRACE_VERSION) {
    throw new Error(`Unsupported Reactlog trace version: ${String(version)}`);
  }
}

// Reports may contain an enriched event list for display. Translate legacy
// aliases at this boundary so replay only reads the portable trace fields.
export function traceForReplay(report: ReactlogData): ReactlogTrace {
  checkTraceVersion(report.trace_version);
  const events = report.events ?? report.log ?? report.entries ?? [];
  return {
    trace_version: TRACE_VERSION,
    log: events.map(event => ({
      ...event,
      action: event.action || event.event || "unknown",
      reactId: event.edge_to || event.node_id || event.reactId || event.id,
      depOnReactId: event.edge_from || event.dependsOn || event.depOnReactId,
    })),
  };
}

type NodeState = "calculating" | "invalidating" | "invalidated" | "ready" | "frozen" | "error";

export function reactiveEventState(action?: string, error?: unknown): NodeState | null {
  if (typeof error === "string" || action === "outputError") return "error";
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

// Step is the inclusive, zero-based index of the last event to apply.
export function replayGraph(trace: ReactlogTrace, step: number) {
  checkTraceVersion(trace.trace_version);
  const states = new Map<string, NodeState>();
  const starts = new Map<string, number>();
  const calculationTimes = new Map<string, number>();
  const frozen = new Set<string>();
  const inactiveEdges = new Set<string>();

  for (const event of trace.log) {
    if (event.action === "dependsOn") {
      const edge = dependencyKey(event);
      if (edge) inactiveEdges.add(edge);
    }
  }

  for (let i = 0; i <= step && i < trace.log.length; i++) {
    const event = trace.log[i]!;
    const { action, reactId } = event;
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
    const state = reactiveEventState(action, event.error);
    if (state) {
      for (const target of event.invalidated_node_ids ?? [reactId]) {
        if (!target) continue;
        if (state === "invalidating" || state === "invalidated") calculationTimes.delete(target);
        // Output observers can exit normally after handling a renderer error.
        if (action === "exit" && state === "ready" && states.get(target) === "error") continue;
        states.set(target, state);
      }
    }
    if (reactId && action === "freeze") frozen.add(reactId);
    if (reactId && action === "thaw") frozen.delete(reactId);
    if (action === "dependsOnRemove" || action === "dependsOn") {
      const edge = dependencyKey(event);
      if (!edge) continue;
      if (action === "dependsOnRemove") inactiveEdges.add(edge);
      else inactiveEdges.delete(edge);
    }
  }

  for (const id of frozen) states.set(id, "frozen");
  return { states, inactiveEdges, calculationTimes };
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
