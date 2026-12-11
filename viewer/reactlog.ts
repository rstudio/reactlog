/* eslint-disable @typescript-eslint/no-explicit-any */
import type { ReactlogData, ReactlogNode } from "./types";
import { checkTraceVersion, inferNodeGroups, isSilentCancelEvent, sourceLocator, reactiveEventState, replayGraph, traceForReplay } from "./replay";
import type { ReactlogTrace } from "./replay";
import { edgeKey, layoutBoxes } from "./layout";
import type { BoxLayout, Point } from "./layout";

declare let reactlogData: ReactlogData;
declare let rawAppSource: string | null | undefined;

const ICONS = {
  play: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
  pause: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
  video: '<svg class="inline-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/></svg>',
  eye: '<svg class="inline-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
  zap: '<svg class="inline-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  clock: '<svg class="inline-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  arrowRight: '<svg class="inline-icon" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
  warn: '<svg class="inline-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  gear: '<svg class="inline-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  check: '<svg class="inline-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  close: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  flame: '<svg class="inline-icon flame-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:var(--danger, #e66f24);vertical-align:-1px;margin-left:4px;"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>'
};

const ALL_ROLES = ['source', 'conductor', 'effect', 'output'];
const LARGE_GRAPH_NODE_COUNT = 200;
// Play advances about a quarter as fast as holding the right arrow key.
const PLAY_STEP_MS = 150;
let currentStep = 0;
let isPlaying = false;
let playTimer: any = null;
let selectedNodeId: any = null;
let focusedNodeId: any = null;
let selectedEdge: { from: string; to: string } | null = null;
let focusedEdge: { from: string; to: string } | null = null;
let selectedSearchNodeId: any = null;
let searchQuery = "";
let searchRawQuery = "";
const searchMatchedNodeIds: Set<string> = new Set();
let activeRoles = new Set(['source', 'conductor', 'observer', 'effect', 'output']);
let hideClientData = true;
let changedNodesOnly = false;
let changedNodeIds: any = null;
// Nodes with no edge that never ran. Large graphs hide them until asked.
const unusedNodeIds: Set<string> = new Set();
let showUnused = true;
const moduleNames: Set<string> = new Set();
let activeBurstIndex = 0;
let zoomLevel = 1;
let panOffset = { x: 0, y: 0 };
let isPanning = false;
let startPan = { x: 0, y: 0 };
let maxSessionDuration = 1.0;
let timelineStops: { step: number; kind: string }[] = [];
let videoFrameRequest: any = null;
let graphSeekTime: any = null;
let videoFrameRequestKind: any = null;
let isSourceDrawerOpen = false;

let currentViewMode = 'flush';
let eventListScope: any = null;
let selectedStageFilter: any = null;
let playbackSpeed = 'step';
let currentTimelineTime = 0;
let realtimePlayLastTick: any = null;
let hasExplicitSession = false;
let didPan = false;
let panOrigin = { x: 0, y: 0 };
const visibleAdjUp: Map<string, Set<string>> = new Map();
const visibleAdjDown: Map<string, Set<string>> = new Map();
const HOVER_DEBOUNCE_MS = 200;
let hoverDebounceTimer: ReturnType<typeof setTimeout> | null = null;
let activeHoverTarget: { kind: 'node'; id: string } | { kind: 'edge'; from: string; to: string } | null = null;

const nodeIndex: Map<any, any> = new Map();
const adjUpstream: Map<any, any> = new Map();
const adjDownstream: Map<any, any> = new Map();
let actionWaves: any[] = [];
let allBursts: any[] = [];
const executionCounts: Map<any, any> = new Map();

function getActiveTheme() {
  const currentAttr = document.documentElement.getAttribute('data-theme');
  if (currentAttr === 'light' || currentAttr === 'dark') return currentAttr;
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) return 'light';
  return 'dark';
}

function updateThemeButton() {
  const btn = (document.getElementById('btn-theme-toggle') as any);
  if (!btn) return;
  const isLight = getActiveTheme() === 'light';
  btn.innerHTML = isLight
    ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>'
    : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
  btn.title = isLight ? 'Switch to dark mode' : 'Switch to light mode';
  btn.setAttribute('aria-label', String(btn.title));
}

function toggleTheme() {
  const current = getActiveTheme();
  const next = current === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', String(next));
  try { localStorage.setItem('shiny_reactlog_theme', next); } catch { /* ignore storage errors */ }
  updateThemeButton();
  renderGraph();
}

function initTheme() {
  let saved: any = null;
  try { saved = localStorage.getItem('shiny_reactlog_theme'); } catch { /* ignore storage errors */ }
  if (saved === 'light' || saved === 'dark') {
    document.documentElement.setAttribute('data-theme', String(saved));
  }
  updateThemeButton();
}

function buildGraphIndices() {
  nodeIndex.clear();
  adjUpstream.clear();
  adjDownstream.clear();
  executionCounts.clear();

  const nodes = reactlogData.nodes || [];
  const edges = reactlogData.edges || [];
  const events = reactlogData.events || reactlogData.log || [];

  nodes.forEach((n: any) => {
    nodeIndex.set(n.id, n);
    adjUpstream.set(n.id, new Set());
    adjDownstream.set(n.id, new Set());
    executionCounts.set(n.id, 0);
  });

  edges.forEach((e: any) => {
    if (e.isolated) return;
    if (adjDownstream.has(e.from)) adjDownstream.get(e.from).add(e.to);
    if (adjUpstream.has(e.to)) adjUpstream.get(e.to).add(e.from);
  });

  events.forEach((ev: any) => {
    const nid = ev.node_id || ev.id;
    const act = ev.action || ev.event;
    if (nid && (act === 'wouldEvaluate' || act === 'outputUpdated' || act === 'valueChange' || act === 'enter' || act === 'exit')) {
      executionCounts.set(nid, (executionCounts.get(nid) || 0) + 1);
    }
  });

  const connected = new Set(edges.flatMap((e: any) => [e.from, e.to]));
  unusedNodeIds.clear();
  moduleNames.clear();
  nodes.forEach((n: any) => { if (nodeGroup(n)) moduleNames.add(nodeGroup(n).toLowerCase()); });
  nodes.forEach((n: any) => { if (!connected.has(n.id) && !executionCounts.get(n.id)) unusedNodeIds.add(n.id); });
}

// Make every node point at a file in `sources` where it can: match the file
// name the log gave, or failing that find the node's label in the code.
function linkNodesToSources() {
  const sources = reactlogData.sources || {};
  const files = Object.keys(sources);
  if (!files.length) return;
  const locate = sourceLocator(sources);
  (reactlogData.nodes || []).forEach((n: any) => {
    if (n.source_file && !Object.prototype.hasOwnProperty.call(sources, n.source_file)) {
      const name = String(n.source_file).replace(/\\/g, '/');
      const matches = files.filter((file) => file.endsWith('/' + name) || name.endsWith('/' + file));
      n.source_file = matches.length === 1 ? matches[0] : undefined;
      if (!n.source_file) n.line = undefined;
    }
    if (Number.isInteger(n.line) && (n.source_file || files.length === 1)) return;
    const found = locate(n.label || '');
    if (found) { n.source_file = found.file; n.line = found.line; n.endLine = undefined; }
  });
}

function isLargeGraph() {
  return (reactlogData.nodes?.length ?? 0) >= LARGE_GRAPH_NODE_COUNT;
}

// A node's box in the graph: its Shiny module, or a group inferred from names.
function nodeGroup(n: any): string {
  return n.module || n.group || '';
}

function toggleUnusedNodes() {
  showUnused = !showUnused;
  refreshExploration();
  fitGraph();
}

function getUpstreamNodes(nodeId: any) {
  const ancestors: Set<any> = new Set();
  const queue = [nodeId];
  while (queue.length > 0) {
    const curr = queue.shift();
    const parents = adjUpstream.get(curr) || new Set();
    for (const p of parents) {
      if (!ancestors.has(p)) {
        ancestors.add(p);
        queue.push(p);
      }
    }
  }
  return ancestors;
}

function getDownstreamNodes(nodeId: any) {
  const descendants: Set<any> = new Set();
  const queue = [nodeId];
  while (queue.length > 0) {
    const curr = queue.shift();
    const children = adjDownstream.get(curr) || new Set();
    for (const c of children) {
      if (!descendants.has(c)) {
        descendants.add(c);
        queue.push(c);
      }
    }
  }
  return descendants;
}

function resolveRepresentativeMembers(repId: string): string[] {
  if (repId.startsWith('module:')) {
    const modName = repId.slice(7);
    const members: string[] = [];
    for (const n of (reactlogData.nodes || [])) {
      if (nodeGroup(n) === modName) members.push(n.id);
    }
    return members.length ? members : [repId];
  }
  return [repId];
}

function collectEdgeFamily(fromRep: string, toRep: string): Set<string> {
  const family = new Set<string>();
  for (const fromId of resolveRepresentativeMembers(fromRep)) {
    family.add(fromId);
    getUpstreamNodes(fromId).forEach((ancestorId: string) => family.add(ancestorId));
  }
  for (const toId of resolveRepresentativeMembers(toRep)) {
    family.add(toId);
    getDownstreamNodes(toId).forEach((descendantId: string) => family.add(descendantId));
  }
  return family;
}

function collectVisibleEdgeFamily(fromRep: string, toRep: string): Set<string> {
  const family = new Set<string>([fromRep, toRep]);
  const upQueue = [fromRep];
  const upSeen = new Set<string>([fromRep]);
  for (let i = 0; i < upQueue.length; i++) {
    const neighbors = visibleAdjUp.get(upQueue[i]!);
    if (!neighbors) continue;
    for (const next of neighbors) {
      if (!upSeen.has(next)) {
        upSeen.add(next);
        family.add(next);
        upQueue.push(next);
      }
    }
  }
  const downQueue = [toRep];
  const downSeen = new Set<string>([toRep]);
  for (let i = 0; i < downQueue.length; i++) {
    const neighbors = visibleAdjDown.get(downQueue[i]!);
    if (!neighbors) continue;
    for (const next of neighbors) {
      if (!downSeen.has(next)) {
        downSeen.add(next);
        family.add(next);
        downQueue.push(next);
      }
    }
  }
  return family;
}

function parseSearchRegex(raw: string): { regex: RegExp | null; isExplicitRegex: boolean; isRegexQuery: boolean } {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.startsWith('module:') || trimmed.startsWith('id:')) {
    return { regex: null, isExplicitRegex: false, isRegexQuery: false };
  }
  const slashMatch = /^\/(.+)\/([gimsuvy]*)$/.exec(trimmed);
  if (slashMatch) {
    const flags = (slashMatch[2] || '').replace(/g/g, '') || 'i';
    try {
      return { regex: new RegExp(slashMatch[1]!, flags), isExplicitRegex: true, isRegexQuery: true };
    } catch {
      return { regex: null, isExplicitRegex: true, isRegexQuery: true };
    }
  }
  const hasSyntax = /[|*?+()[\]{}\\]/.test(trimmed) || trimmed.startsWith('^') || (trimmed.startsWith('^') && trimmed.endsWith('$'));
  if (!hasSyntax) {
    return { regex: null, isExplicitRegex: false, isRegexQuery: false };
  }
  try {
    return { regex: new RegExp(trimmed, 'i'), isExplicitRegex: false, isRegexQuery: true };
  } catch {
    return { regex: null, isExplicitRegex: false, isRegexQuery: false };
  }
}

function findMatchingEdges(query: string, parsedRegex: RegExp | null) {
  const seen = new Set<string>();
  const matches: { from: string; to: string; fromLabel: string; toLabel: string }[] = [];
  for (const e of (reactlogData.edges || [])) {
    const key = edgeKey(e.from, e.to);
    if (seen.has(key)) continue;
    seen.add(key);
    const fromLabel = nodeDisplayName(e.from);
    const toLabel = nodeDisplayName(e.to);
    const candidates = [
      `${fromLabel} -> ${toLabel}`,
      `${fromLabel} → ${toLabel}`,
      `${e.from} -> ${e.to}`,
      `${e.from} ${e.to}`,
    ];
    const hit = parsedRegex
      ? candidates.some(s => parsedRegex.test(s))
      : candidates.some(s => s.toLowerCase().includes(query));
    if (hit) matches.push({ from: e.from, to: e.to, fromLabel, toLabel });
  }
  return matches;
}

function getActiveLineageSet() {
  searchMatchedNodeIds.clear();
  if (!searchQuery) return null;
  if (focusedEdge) {
    const expectedQuery = `${nodeDisplayName(focusedEdge.from)} -> ${nodeDisplayName(focusedEdge.to)}`.toLowerCase();
    const expectedAlt = `${nodeDisplayName(focusedEdge.from)} → ${nodeDisplayName(focusedEdge.to)}`.toLowerCase();
    if (searchQuery === expectedQuery || searchQuery === expectedAlt) {
      resolveRepresentativeMembers(focusedEdge.from).forEach(id => searchMatchedNodeIds.add(id));
      resolveRepresentativeMembers(focusedEdge.to).forEach(id => searchMatchedNodeIds.add(id));
      return collectEdgeFamily(focusedEdge.from, focusedEdge.to);
    }
  }
  const isIdQuery = searchQuery.startsWith('id:');
  const selectedSearchNode = selectedSearchNodeId ? nodeIndex.get(selectedSearchNodeId) : null;
  const focusedNode = focusedNodeId ? nodeIndex.get(focusedNodeId) : null;
  const matchedNode = (selectedSearchNode && searchQuery === nodeDisplayName(selectedSearchNode).toLowerCase())
    ? selectedSearchNode
    : ((focusedNode && searchQuery === nodeDisplayName(focusedNode).toLowerCase()) ? focusedNode : null);
  const parsed = parseSearchRegex(searchRawQuery || searchQuery);
  const isEdgeQuery = !isIdQuery && !searchQuery.startsWith('module:') && (searchQuery.includes('->') || searchQuery.includes('→'));
  if (!isIdQuery && !matchedNode && !parsed.isRegexQuery && !isEdgeQuery) return null;

  const matchingIds: string[] = matchedNode ? [matchedNode.id] : [];
  if (isIdQuery) {
    const needle = searchQuery.slice(3).trim().toLowerCase();
    if (!needle) return null;
    (reactlogData.nodes || []).forEach((n: any) => {
      const nid = String(n.id || '').toLowerCase();
      const nlabel = String(n.label || '').toLowerCase();
      const nname = String(n.name || '').toLowerCase();
      if (
        nid === needle ||
        nid.endsWith(':' + needle) ||
        nid.includes(needle) ||
        nlabel === needle ||
        nname === needle
      ) {
        matchingIds.push(n.id);
      }
    });
  } else if (!matchedNode && (parsed.isRegexQuery || isEdgeQuery)) {
    const queryForScore = searchRawQuery || searchQuery;
    if (!isEdgeQuery && (!hideClientData || parsed.isRegexQuery)) {
      for (const n of (reactlogData.nodes || [])) {
        if (hideClientData && isClientDataNode(n) && (!parsed.regex || !parsed.regex.test(String(n.label || '') + ' ' + String(n.id || '')))) {
          continue;
        }
        if (Number.isFinite(nodeSearchScore(n, queryForScore))) {
          matchingIds.push(n.id);
        }
      }
    }
    const lineage = new Set<string>();
    matchingIds.forEach((id: string) => {
      searchMatchedNodeIds.add(id);
      lineage.add(id);
      getUpstreamNodes(id).forEach((ancestorId: string) => lineage.add(ancestorId));
      getDownstreamNodes(id).forEach((descendantId: string) => lineage.add(descendantId));
    });
    if (matchingIds.length === 0 || isEdgeQuery) {
      const edgeMatches = findMatchingEdges(searchQuery, parsed.regex);
      for (const em of edgeMatches) {
        searchMatchedNodeIds.add(em.from);
        searchMatchedNodeIds.add(em.to);
        collectEdgeFamily(em.from, em.to).forEach(id => lineage.add(id));
      }
    }
    return lineage.size > 0 ? lineage : null;
  }
  if (matchingIds.length === 0) return null;
  const lineage = new Set(matchingIds);
  matchingIds.forEach((id: any) => {
    searchMatchedNodeIds.add(id);
    getUpstreamNodes(id).forEach((ancestorId: any) => lineage.add(ancestorId));
    getDownstreamNodes(id).forEach((descendantId: any) => lineage.add(descendantId));
  });
  return lineage;
}

function syncSearchClearButton() {
  const input = (document.getElementById('search-input') as any);
  const clearBtn = (document.getElementById('search-clear') as any);
  if (!clearBtn) return;
  const hasValue = Boolean((input && input.value && input.value.trim()) || searchQuery || selectedSearchNodeId || focusedEdge);
  clearBtn.hidden = !hasValue;
}

function filterLineageForNode(nodeId: any) {
  if (!nodeId) return;
  const node = nodeIndex.get(nodeId);
  const filterVal = node ? nodeDisplayName(node) : `id:${nodeId}`;
  focusedEdge = null;
  selectedEdge = null;
  selectedSearchNodeId = nodeId;
  searchRawQuery = filterVal;
  searchQuery = filterVal.toLowerCase();
  (document.getElementById('search-input') as any).value = filterVal;
  syncSearchClearButton();
  closeSearchChoices();
  if (node && isClientDataNode(node)) setClientDataVisibility('show');
  if (node && nodeGroup(node)) { collapsedModules.delete(nodeGroup(node)); autoCollapsedGroups.delete(nodeGroup(node)); }
  if (node && changedNodeIds && !changedNodeIds.has(node.id)) changedNodesOnly = false;
  activeRoles = new Set(['source', 'conductor', 'observer', 'effect', 'output']);
  selectNode(nodeId);
  fitGraph();
}

function filterLineageForEdge(fromRep: string, toRep: string) {
  if (!fromRep || !toRep) return;
  const fromLabel = nodeDisplayName(fromRep);
  const toLabel = nodeDisplayName(toRep);
  const filterVal = `${fromLabel} -> ${toLabel}`;
  selectedSearchNodeId = null;
  focusedNodeId = null;
  selectedNodeId = null;
  selectedEdge = null;
  focusedEdge = null;
  focusedEdge = { from: fromRep, to: toRep };
  selectedEdge = { from: fromRep, to: toRep };
  searchRawQuery = filterVal;
  searchQuery = filterVal.toLowerCase();
  (document.getElementById('search-input') as any).value = filterVal;
  syncSearchClearButton();
  closeSearchChoices();
  for (const id of [...resolveRepresentativeMembers(fromRep), ...resolveRepresentativeMembers(toRep)]) {
    const node = nodeIndex.get(id);
    if (node && isClientDataNode(node)) setClientDataVisibility('show');
    if (node && nodeGroup(node)) { collapsedModules.delete(nodeGroup(node)); autoCollapsedGroups.delete(nodeGroup(node)); }
    if (node && changedNodeIds && !changedNodeIds.has(node.id)) changedNodesOnly = false;
  }
  activeRoles = new Set(['source', 'conductor', 'observer', 'effect', 'output']);
  renderInspector();
  renderGraph();
  updateSourceHighlight();
  updateTraceTimelineScrubber(getCurrentStepTime());
  fitGraph();
}

function filterItems(arr: any, predicate: any) {
  const out: any[] = [];
  for (const item of (arr || [])) {
    if (predicate(item)) out.push(item);
  }
  return out;
}

function cleanName(n: any): string {
  if (!n) return '';
  let s = String(n);
  s = s.replace(/^Observed\s+[^:]*:\s*/i, '');
  s = s.replace(/^click\s+(on\s+)?/i, '');
  s = s.replace(/^(input|output|calc|effect)[:.]/, '');
  s = s.replace(/^(input#|#)/, '');
  s = s.replace(/^(on[,\s]+)/i, '');
  s = s.replace(/^[.#$]/, '');
  s = (s.split('=')[0] || '').trim();
  return s;
}

function friendlyNodeName(nodeOrId: any) {
  if (!nodeOrId) return '';
  const node = (typeof nodeIndex !== 'undefined' && nodeIndex.get(nodeOrId)) ||
    ((reactlogData.nodes || []).find((n: any) => n.id === nodeOrId)) ||
    (typeof nodeOrId === 'object' ? nodeOrId : null);

  const raw = node ? (node.label || node.name || node.id || '') : String(nodeOrId);
  const mod = node ? (node.module || '') : '';
  const line = node ? node.line : null;
  const role = node ? (node.role || node.type || '') : '';

  let cleanMod = mod;
  if (cleanMod) {
    cleanMod = cleanMod.replace(/_wrapper(-[a-zA-Z0-9_]+)?$/, '').replace(/-[a-zA-Z0-9_]+$/, '');
  }

  const isAnon = raw.includes('<anonymous>');
  const isRawId = /^r\d+$/.test(raw);
  if (isAnon || isRawId) {
    const prefix = (role === 'conductor' || role === 'calc' || raw.includes('calc')) ? 'calc' : 'effect';
    if (cleanMod) return `${prefix} (${cleanMod})`;
    if (line) return `${prefix} (line ${line})`;
    return prefix;
  }

  let s = cleanName(raw);
  s = s.replace(/^(reactive\.effect|reactive\.calc)\s*/, '');
  s = s.replace(/^\.clientdata_output_/, '').replace(/^\.clientdata_/, '').replace(/_hidden$/, '');
  s = s.replace(/^[.#$]/, '');

  const colonParts = s.split(':');
  if (colonParts.length === 2 && colonParts[0] && colonParts[1]) {
    const prefixMod = colonParts[0].trim();
    const name = colonParts[1].trim();
    const displayMod = cleanMod || prefixMod;
    return displayMod ? `${name} (${displayMod})` : name;
  }

  s = s.trim();
  if (cleanMod && !s.endsWith(`(${cleanMod})`)) {
    return `${s} (${cleanMod})`;
  }
  return s || raw;
}

function formatHumanValue(val: any) {
  if (val === null || val === undefined) return '';
  if (typeof val === 'string' && val.length > 20) return val.slice(0, 18) + '…';
  return String(val);
}

// Maps a server-built wave to a burst.
function waveToBurst(w: any, idx: any) {
  const inputs: any[] = [];
  if (w.trigger_node_id) {
    inputs.push({
      name: nodeDisplayName(w.trigger_node_id),
      nodeId: w.trigger_node_id,
      step: w.start_step,
      isClick: !w.trigger_value,
      details: w.trigger || w.human_action,
      value: w.trigger_value
    });
  }
  const calcs = filterItems(w.inferred_executions || [], (id: any) => id.startsWith('calc:') || nodeIndex.get(id)?.type === 'calc')
    .map((id: any) => ({ name: nodeDisplayName(id), nodeId: id, step: w.start_step }));
  const outputs = filterItems(w.inferred_executions || [], (id: any) => id.startsWith('output:') || nodeIndex.get(id)?.type === 'output')
    .map((id: any) => ({ name: nodeDisplayName(id), nodeId: id, step: w.start_step }));

  let shortLabel = w.is_mark ? (w.short_label || '') : nodeDisplayName(w.short_label || '');
  if (!shortLabel) {
    if (w.is_init) {
      shortLabel = 'Init';
    } else if (w.trigger_node_id) {
      shortLabel = nodeDisplayName(w.trigger_node_id);
    } else if (w.trigger_label) {
      shortLabel = nodeDisplayName(w.trigger_label);
    } else {
      shortLabel = 'Action';
    }
  }

  return {
    id: w.action_id || `burst-${idx}`,
    index: w.index !== undefined ? w.index : idx,
    isInit: Boolean(w.is_init),
    isMark: Boolean(w.is_mark),
    startTime: w.start_time || 0.0,
    endTime: w.end_time || 0.0,
    time: w.start_time || 0.0,
    startStep: w.start_step || 0,
    endStep: w.end_step || 0,
    triggerLabel: w.is_mark ? (w.trigger_label || w.trigger || 'Action') : nodeDisplayName(w.trigger_label || w.trigger || 'Action'),
    shortLabel: shortLabel,
    humanAction: w.is_mark ? (w.human_action || w.trigger || 'Action') : nodeDisplayName(w.human_action || w.trigger || 'Action'),
    triggerNodeId: w.trigger_node_id || '',
    triggerValue: w.trigger_value,
    inputs: inputs,
    calcs: calcs,
    outputs: outputs,
    invalidatedNodes: new Set(w.invalidated_nodes || []),
    inferredExecutions: new Set(w.inferred_executions || []),
    observedExecutions: new Set(w.observed_executions || []),
    observedOutputs: new Set(w.observed_outputs || []),
    totalEvents: (w.end_step - w.start_step + 1),
    userChanges: inputs.length,
    details: w.trigger || 'Action'
  };
}

function buildActionWaves() {
  const events = reactlogData.events || reactlogData.log || [];
  const hasFlushBoundaries = events.some((ev: any) => (ev.action || ev.event) === 'queueEmpty');
  if (!hasFlushBoundaries && reactlogData.action_waves && reactlogData.action_waves.length > 0) {
    const rawWaves = reactlogData.action_waves;
    const coalesced: any[] = [];
    for (let i = 0; i < rawWaves.length; i++) {
      const w = rawWaves[i];
      const nextW = rawWaves[i + 1];
      if (nextW && w.trigger && w.trigger.startsWith('Click:') && (w.inferred_executions || []).length === 0 && Math.abs((nextW.start_time || 0) - (w.start_time || 0)) <= 0.05) {
        nextW.human_action = `${w.trigger} → ${nextW.human_action || nextW.trigger}`;
        continue;
      }
      coalesced.push(w);
    }
    const mapped = coalesced.map(waveToBurst);
    allBursts = mapped;
    actionWaves = filterItems(mapped, (w: any) => !w.isInit);
    return;
  }
  actionWaves = [];
  allBursts = [];
  const nodeMap: Map<any, any> = new Map();
  const lastKnownValues: Map<any, any> = new Map();
  const waveInitialValues: Map<any, any> = new Map();
  (reactlogData.nodes || []).forEach((n: any) => {
    if (n.id) nodeMap.set(n.id, n);
    if (n.value !== undefined && n.value !== null) {
      lastKnownValues.set(nodeDisplayName(n), n.value);
    }
  });
  let initWave: any = null;
  let curWave: any = null;
  let execDepth = 0;
  // Recorded ids (`r3`) carry no name; use friendlyNodeName instead.
  const waveNodeName = (nId: any) => /<anonymous>/.test(nodeMap.get(nId)?.label || '') ? friendlyNodeName(nId) : nodeDisplayName(nId);

  events.forEach((ev: any, idx: any) => {
    const evAction = ev.action || ev.event || '';
    if (evAction === 'enter') execDepth++;
    if (evAction === 'exit') execDepth = Math.max(0, execDepth - 1);
    const isInit = ev.phase === 'init' || ['define', 'analysisInit', 'createContext', 'sessionInit'].includes(evAction);
    const t = ev.time_sec !== undefined ? ev.time_sec : (ev.time !== undefined ? ev.time : 0);

    if (isInit && !hasFlushBoundaries) {
      if (ev.value !== undefined && ev.value !== null) {
        const initId = ev.node_id || ev.id || '';
        // Recorded inputs are named by label, as in the interaction branch below.
        const raw = ((ev.type === 'input' || ev.node_type === 'input') && !initId.startsWith('input:') ? (ev.node_label || ev.label) : '') || initId || ev.node_label || ev.label || '';
        const name = nodeDisplayName(raw);
        if (name) lastKnownValues.set(name, ev.value);
      }
      if (!initWave) {
        initWave = {
          id: 'burst-init',
          index: 0,
          isInit: true,
          startTime: t,
          endTime: t,
          time: t,
          startStep: idx,
          endStep: idx,
          triggerLabel: 'Init',
          shortLabel: 'Init',
          humanAction: 'Init',
          inputs: [],
          calcs: [],
          outputs: [],
          totalEvents: 0,
          userChanges: 0,
          details: 'Application Initialization',
        };
      }
      initWave.endStep = idx;
      initWave.endTime = t;
      initWave.totalEvents++;
      const initType = ev.type || ev.node_type;
      if (evAction === 'enter' && (initType === 'calc' || initType === 'output')) {
        const nId = ev.node_id || ev.id || '';
        const name = waveNodeName(nId);
        const ran = initType === 'calc' ? initWave.calcs : initWave.outputs;
        if (name && !ran.some((item: any) => item.name === name)) {
          ran.push({ name, nodeId: nId, step: idx, details: ev.details });
        }
      }
    } else {
      if (evAction === 'userMark') {
        if (!hasFlushBoundaries && ev.mark_wave) {
          const markIdx = actionWaves.length + 1;
          actionWaves.push(waveToBurst({ ...ev.mark_wave, action_id: `mark-${markIdx}`, index: markIdx }, markIdx));
          curWave = null;
        }
        return;
      }
      const nId = ev.node_id || ev.id || '';
      const nNode = nodeMap.get(nId);
      // Recorded (live) reactlogs identify inputs by type, not an `input:` id.
      const isInputNode = ev.type === 'input' || ev.node_type === 'input' || (nNode && (nNode.type === 'input' || nNode.role === 'source'));
      const isUserAction = evAction === 'inputChange' || evAction === 'userClick' || evAction === 'userAction' || (isInputNode && evAction === 'valueChange');
      const raw = (isInputNode && !nId.startsWith('input:') ? (ev.node_label || ev.label || (nNode && nNode.label)) : '') || nId || ev.details || (nNode && nNode.label) || '';
      const inputName = nodeDisplayName(raw);
      const isSameInput = Boolean(curWave && inputName && curWave.inputs.some((item: any) => item.name === inputName));
      const isNewTrigger = isUserAction && curWave && curWave.inputs.length > 0 && !isSameInput;
      const isExecution = evAction === 'enter' || evAction === 'recalculate' || evAction === 'output' || evAction === 'render';
      const isInvalidation = evAction === 'invalidate' || evAction === 'invalidateStart' || evAction === 'propagate' || ev.semantic_state === 'invalidated';

      if (!hasFlushBoundaries && !curWave && !isUserAction && !isExecution) {
        return;
      }

      if (!curWave || (!hasFlushBoundaries && ((t - curWave.startTime) > 0.25 || isNewTrigger))) {
        curWave = {
          id: `burst-${actionWaves.length + 1}`,
          index: actionWaves.length + 1,
          isInit: isInit,
          recorded: hasFlushBoundaries,
          completed: false,
          startTime: t,
          endTime: t,
          time: t,
          startStep: idx,
          endStep: idx,
          triggerLabel: isInit ? 'Init' : '',
          shortLabel: isInit ? 'Init' : '',
          humanAction: isInit ? 'Init' : '',
          triggerNodeId: '',
          triggerValue: ev.value,
          inputs: [],
          calcs: [],
          outputs: [],
          invalidatedNodes: new Set(),
          totalEvents: 0,
          userChanges: 0,
          details: ev.details || evAction,
        };
        actionWaves.push(curWave);
      }
      curWave.endStep = idx;
      curWave.endTime = t;
      curWave.totalEvents++;

      if (evAction === 'queueEmpty') {
        if (execDepth === 0) {
          curWave.completed = true;
          curWave = null;
        }
        return;
      }

      if (isUserAction || nId.startsWith('input:') || isInputNode) {
        if (isInit) {
          if (inputName && ev.value !== undefined && ev.value !== null) lastKnownValues.set(inputName, ev.value);
        } else if (!raw.includes('clientdata') && !raw.includes('pixelratio') && !raw.includes('_hidden')) {
          const name = inputName || 'input';
          if (!waveInitialValues.has(curWave)) {
            waveInitialValues.set(curWave, new Map(lastKnownValues));
          }
          const waveBaseValues = waveInitialValues.get(curWave);
          const prevVal = waveBaseValues.get(name);
          const newVal = ev.value !== undefined ? ev.value : null;
          if (newVal !== null) lastKnownValues.set(name, newVal);

          curWave.shortLabel = name;
          curWave.triggerLabel = name;
          curWave.triggerNodeId = nId;
          curWave.triggerValue = newVal;
          if (evAction === 'userClick') {
            curWave.humanAction = `Click: ${name}`;
            curWave.shortLabel = `Click: ${name}`;
          } else if (prevVal !== undefined && newVal !== null && prevVal !== newVal) {
            curWave.humanAction = `${name}: ${formatHumanValue(prevVal)} → ${formatHumanValue(newVal)}`;
          } else if (newVal !== null) {
            curWave.humanAction = `${name}: ${formatHumanValue(newVal)}`;
          } else {
            curWave.humanAction = `${name} changed`;
          }

          const existingInput = curWave.inputs.find((item: any) => item.name === name);
          if (!existingInput) {
            curWave.inputs.push({ name, nodeId: nId, step: idx, isClick: evAction === 'userClick' || evAction === 'userAction', details: ev.details, value: ev.value });
            curWave.userChanges++;
          } else {
            existingInput.value = newVal;
          }
        }
      } else if (isExecution && nId && (nId.startsWith('calc:') || nId.startsWith('effect:') || (ev.type === 'calc') || (ev.node_type === 'conductor') || (nNode && (nNode.type === 'calc' || nNode.role === 'conductor')))) {
        const name = waveNodeName(nId);
        if (name && !curWave.calcs.some((item: any) => item.name === name)) {
          curWave.calcs.push({ name, nodeId: nId, step: idx, details: ev.details });
        }
      } else if (isExecution && nId && (nId.startsWith('output:') || (ev.type === 'output') || (ev.node_type === 'observer') || (nNode && (nNode.type === 'output' || nNode.role === 'observer')))) {
        const name = waveNodeName(nId);
        if (name && !curWave.outputs.some((item: any) => item.name === name)) {
          curWave.outputs.push({ name, nodeId: nId, step: idx, details: ev.details });
        }
      } else if (isInvalidation) {
        if (!curWave.invalidatedNodes) curWave.invalidatedNodes = new Set();
        if (nId) curWave.invalidatedNodes.add(nId);
        if (Array.isArray(ev.invalidated_node_ids)) {
          ev.invalidated_node_ids.forEach((id: any) => { if (id) curWave.invalidatedNodes.add(id); });
        }
      }
    }
  });

  actionWaves = filterItems(actionWaves, (w: any) => w.completed || w.inputs.length > 0 || w.calcs.length > 0 || w.outputs.length > 0 || w.isMark || (!hasFlushBoundaries && w.invalidatedNodes && w.invalidatedNodes.size > 0));
  actionWaves.forEach((w: any, i: any) => {
    w.index = i + 1;
    w.id = `burst-${i + 1}`;
    if (!w.triggerLabel) {
      if (w.inputs.length > 0) {
        w.humanAction = `${w.inputs[0].name} changed`;
        w.triggerLabel = w.inputs[0].name;
        w.shortLabel = w.inputs[0].name;
      } else if (w.calcs.length > 0) {
        w.humanAction = `Recalc: ${w.calcs[0].name}`;
        w.triggerLabel = w.calcs[0].name;
        w.shortLabel = w.calcs[0].name;
      } else if (w.outputs.length > 0) {
        w.humanAction = `Render: ${w.outputs[0].name}`;
        w.triggerLabel = w.outputs[0].name;
        w.shortLabel = w.outputs[0].name;
      } else {
        w.humanAction = 'Action';
        w.triggerLabel = 'Action';
        w.shortLabel = 'Action';
      }
    }
  });

  allBursts = (initWave && initWave.totalEvents > 0 ? [initWave] : []).concat(actionWaves);
  actionWaves = filterItems(allBursts, (w: any) => !w.isInit && !w.isMark);
  if (allBursts.length === 0) {
    allBursts = [{
      id: 'burst-init',
      index: 0,
      isInit: true,
      isMark: false,
      startTime: 0,
      endTime: 0,
      time: 0,
      startStep: 0,
      endStep: Math.max(0, (reactlogData.events || []).length - 1),
      triggerLabel: 'Init',
      shortLabel: 'Init',
      humanAction: 'Init',
      triggerNodeId: '',
      triggerValue: null,
      inputs: [],
      calcs: [],
      outputs: [],
      invalidatedNodes: new Set(),
      inferredExecutions: new Set(),
      observedExecutions: new Set(),
      observedOutputs: new Set(),
      totalEvents: Math.max(1, (reactlogData.events || []).length),
      userChanges: 0,
      details: 'Initial State'
    }];
  }
}

function getCurrentStepTime() {
  const events = reactlogData.events || reactlogData.log || [];
  const ev = events[currentStep];
  return ev ? (ev.time_sec ?? ev.time ?? 0) : 0;
}

function initTraceTimeline() {
  const events = reactlogData.events || reactlogData.log || [];
  const video = (document.getElementById('session-video') as any);
  maxSessionDuration = events.reduce((max: any, ev: any) => Math.max(max, ev.time_sec ?? ev.time ?? 0), Number.isFinite(video?.duration) ? video.duration : 1);
  (document.getElementById('trace-total-time') as any).textContent = formatTime(maxSessionDuration);
  const markers = (document.getElementById('trace-markers') as any);
  markers.replaceChildren();
  timelineStops = [];
  let depth = 0;
  events.forEach((ev: any, step: any) => {
    const action = ev.action || ev.event || '';
    if (['enter', 'execStart'].includes(action)) depth++;
    let outputComplete = action === 'outputUpdated' || ev.event === 'outputUpdated';
    if (['exit', 'execEnd'].includes(action)) {
      depth = Math.max(0, depth - 1);
      outputComplete = depth === 0;
    }
    const kind = isErrorEvent(ev)
      ? 'error'
      : isCancelledEvent(ev)
      ? 'cancelled'
      : ['mark', 'userMark'].includes(action)
      ? 'mark'
      : isIdleEvent(ev)
      ? 'idle'
      : outputComplete
      ? 'output'
      : null;
    if (!kind) return;
    timelineStops.push({ step, kind });
    const label = kind === 'error'
      ? 'Error'
      : kind === 'cancelled'
      ? 'Early return'
      : kind === 'mark'
      ? 'User mark'
      : kind === 'idle'
      ? 'Idle'
      : 'Output calculation';
    const time = formatTime(ev.time_sec ?? ev.time ?? 0);
    const description = (kind === 'error' || kind === 'cancelled')
      ? formatEventDetails(ev)
      : kind === 'mark'
      ? (ev.node_label || ev.label || ev.details || '')
      : nodeDisplayName(ev.node_id || ev.id || ev.node_label || ev.label || '');
    const text = `${label} · Step ${step} · ${time}${description ? ' · ' + description : ''}`;
    const marker = document.createElement('button');
    marker.type = 'button';
    marker.tabIndex = -1;
    marker.className = `timeline-marker is-${kind}`;
    marker.dataset.step = step;
    marker.setAttribute('aria-label', String(text));
    marker.title = text;
    const width = Math.min(100, 75 / Math.max(1, events.length - 1));
    marker.style.width = `${width}%`;
    marker.style.left = `${Math.max(0, 100 * step / Math.max(1, events.length - 1) - width)}%`;
    const tooltip = (document.getElementById('timeline-tooltip') as any);
    marker.onmouseenter = marker.onfocus = () => { tooltip.textContent = text; tooltip.hidden = false; };
    marker.onmouseleave = marker.onblur = () => { tooltip.hidden = true; };
    marker.onclick = () => { seekTo(step); };
    markers.appendChild(marker);
  });
  const track = (document.getElementById('trace-track-wrap') as any);
  const seekPointer = (event: any) => {
    const box = track.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (event.clientX - box.left) / box.width));
    seekTo(Math.round(ratio * Math.max(0, events.length - 1)));
  };
  track.onpointerdown = (event: any) => {
    if (event.button !== 0) return;
    event.preventDefault();
    track._dragging = true;
    try { track.setPointerCapture(event.pointerId); } catch { /* ignore */ }
    (document.getElementById('scrubber-range') as any).focus({ preventScroll: true });
    const marker = event.target.closest('.timeline-marker');
    if (marker) seekTo(Number(marker.dataset.step)); else seekPointer(event);
  };
  track.onpointermove = (event: any) => {
    if ((track._dragging || track.hasPointerCapture(event.pointerId)) && event.buttons === 1) {
      (document.getElementById('timeline-tooltip') as any).hidden = true;
      seekPointer(event);
    } else if (event.buttons === 0) {
      track._dragging = false;
    }
  };
  track.onpointerup = (event: any) => {
    track._dragging = false;
    if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId);
  };
  track.onpointercancel = () => { track._dragging = false; };
  updateTraceTimelineScrubber(getCurrentStepTime());
}

let secondaryTimelineMode: any = null;
let secondaryTimelineTarget: any = null;

function openSecondaryTimelineForFlush(wave?: any) {
  if (!wave) {
    wave = allBursts.slice().reverse().find((w: any) => currentStep >= w.startStep) || allBursts[0];
  }
  if (!wave) return;
  secondaryTimelineMode = 'flush';
  secondaryTimelineTarget = wave;
  renderSecondaryTimeline();
}

function openSecondaryTimelineForNode() {
  openSecondaryTimelineForFlush();
}

function toggleSecondaryTimelineForFlush(wave: any) {
  const bar = (document.getElementById('secondary-timeline-bar') as any);
  if (secondaryTimelineMode === 'flush' && bar && !bar.hidden) {
    closeSecondaryTimeline();
  } else {
    openSecondaryTimelineForFlush(wave);
  }
}

function closeSecondaryTimeline() {
  secondaryTimelineMode = null;
  secondaryTimelineTarget = null;
  const bar = (document.getElementById('secondary-timeline-bar') as any);
  if (bar) bar.hidden = true;
}

function renderSecondaryTimeline() {
  const bar = (document.getElementById('secondary-timeline-bar') as any);
  if (!bar) return;
  if (!secondaryTimelineMode) {
    bar.hidden = true;
    return;
  }
  bar.hidden = false;
  const tag = (document.getElementById('secondary-timeline-tag') as any);
  const title = (document.getElementById('secondary-timeline-title') as any);
  const meta = (document.getElementById('secondary-timeline-meta') as any);
  const chips = (document.getElementById('secondary-timeline-chips') as any);
  chips.replaceChildren();

  const events = reactlogData.events || reactlogData.log || [];
  const wave = secondaryTimelineTarget;
  if (!wave) return;

  const waveIndex = allBursts.indexOf(wave);
  const flushNum = waveIndex >= 0 ? waveIndex + 1 : (wave.index || 1);
  tag.textContent = `Activity ${flushNum} of ${allBursts.length}`;
  tag.className = 'secondary-timeline-tag tag-flush';

  const waveStart = wave.startStep !== undefined ? wave.startStep : 0;
  const waveEnd = wave.endStep !== undefined ? wave.endStep : (events.length - 1);
  const flushTitle = wave.humanAction || wave.triggerLabel || (wave.isInit ? 'Initial render' : `Activity ${flushNum}`);
  title.textContent = flushTitle;

  const invCount = wave.invalidatedNodes ? wave.invalidatedNodes.size : 0;
  const calcCount = wave.calcs ? wave.calcs.length : 0;
  const outCount = wave.outputs ? wave.outputs.length : 0;
  const stepCount = Math.max(1, waveEnd - waveStart + 1);
  meta.textContent = `${stepCount} step${stepCount === 1 ? '' : 's'} · ${invCount} invalidated · ${calcCount} calcs · ${outCount} outputs`;

  const stages: any[] = [];

  let triggerStep = waveStart;
  let triggerLabel = wave.humanAction || wave.triggerLabel || (wave.isInit ? 'Initial render' : 'Trigger');
  for (let s = waveStart; s <= waveEnd && s < events.length; s++) {
    const ev = events[s]!;
    const act = ev.action || ev.event || '';
    if (ev.phase === 'interaction' || act === 'inputChange' || act === 'userClick' || act === 'userAction' || act === 'valueChange') {
      triggerStep = s;
      if (!wave.humanAction && (ev.node_id || ev.id || ev.node_label || ev.label)) {
        triggerLabel = friendlyNodeName(ev.node_id || ev.id || ev.node_label || ev.label);
      }
      break;
    }
  }
  stages.push({
    step: triggerStep,
    kind: 'Trigger',
    label: triggerLabel,
    fullName: triggerLabel,
    icon: ICONS.zap,
    cssClass: 'pill-trigger'
  });

  if (invCount > 0) {
    let invStep = waveStart;
    for (let s = waveStart; s <= waveEnd && s < events.length; s++) {
      const ev = events[s]!;
      const act = ev.action || ev.event || '';
      if (act === 'invalidate' || act === 'invalidateStart' || act === 'propagate' || ev.semantic_state === 'invalidated') {
        invStep = s;
        break;
      }
    }
    const invArray = [...new Set(filterItems(Array.from(wave.invalidatedNodes).map(friendlyNodeName), Boolean))];
    let invLabel: string;
    if (invArray.length === 1) {
      invLabel = invArray[0];
    } else if (invArray.length <= 2) {
      invLabel = invArray.join(', ');
    } else {
      invLabel = `${invArray.length} nodes`;
    }
    stages.push({
      step: invStep,
      kind: 'Invalidated',
      label: invLabel,
      fullName: invArray.join(', '),
      icon: ICONS.warn,
      cssClass: 'pill-invalidation'
    });
  }

  if (calcCount > 0) {
    let calcStep = wave.recorded ? null : waveStart;
    for (let s = waveStart; s <= waveEnd && s < events.length; s++) {
      const ev = events[s]!;
      const act = ev.action || ev.event || '';
      if (act === 'exit' && (ev.type === 'calc' || ev.node_type === 'calc' || ev.node_type === 'conductor')) {
        calcStep = s;
      }
    }
    const calcArray = [...new Set(filterItems(wave.calcs.map((c: any) => friendlyNodeName(c.nodeId || c.name || c.id)), Boolean))];
    let calcLabel: string;
    if (calcArray.length === 1) {
      calcLabel = calcArray[0];
    } else if (calcArray.length <= 2) {
      calcLabel = calcArray.join(', ');
    } else {
      calcLabel = `${calcArray.length} calcs`;
    }
    if (calcStep !== null) stages.push({
      step: calcStep,
      kind: 'Calculated',
      label: calcLabel,
      fullName: calcArray.join(', '),
      icon: ICONS.gear,
      cssClass: 'pill-calc'
    });
  }

  if (outCount > 0) {
    let outStep = wave.recorded ? null : waveStart;
    for (let s = waveStart; s <= waveEnd && s < events.length; s++) {
      const ev = events[s]!;
      const act = ev.action || ev.event || '';
      if ((act === 'output' || act === 'render' || act === 'outputUpdated') || (act === 'exit' && (ev.type === 'output' || ev.node_type === 'output' || ev.node_type === 'observer'))) {
        outStep = s;
      }
    }
    const outArray = [...new Set(filterItems(wave.outputs.map((o: any) => friendlyNodeName(o.nodeId || o.name || o.id)), Boolean))];
    let outLabel: string;
    if (outArray.length === 1) {
      outLabel = outArray[0];
    } else if (outArray.length <= 2) {
      outLabel = outArray.join(', ');
    } else {
      outLabel = `${outArray.length} outputs`;
    }
    if (outStep !== null) stages.push({
      step: outStep,
      kind: 'Rendered',
      label: outLabel,
      fullName: outArray.join(', '),
      icon: ICONS.eye,
      cssClass: 'pill-output'
    });
  }

  if (!wave.recorded || wave.completed) {
    stages.push({
      step: waveEnd,
      kind: 'Idle',
      label: 'Idle',
      fullName: 'Update complete / idle',
      icon: ICONS.check,
      cssClass: 'pill-idle'
    });
  }

  stages.sort((a: any, b: any) => a.step - b.step);

  let activeIndex = 0;
  stages.forEach((stg: any, i: any) => {
    if (currentStep >= stg.step) {
      activeIndex = i;
    }
  });

  stages.forEach((stg: any, i: any) => {
    if (i > 0) {
      const arrow = document.createElement('span');
      arrow.className = 'secondary-stage-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.innerHTML = ICONS.arrowRight;
      chips.appendChild(arrow);
    }

    const pill = document.createElement('button');
    pill.type = 'button';
    pill.className = 'secondary-stage-pill ' + stg.cssClass + (i === activeIndex ? ' is-active' : '');
    pill.dataset.step = stg.step;
    pill.innerHTML = `<span class="stage-icon">${stg.icon}</span><span class="stage-kind">${escapeHTML(stg.kind)}:</span><span class="stage-name" title="${escapeHTML(stg.fullName)}">${escapeHTML(stg.label)}</span>`;
    pill.onclick = (e: any) => {
      e.stopPropagation();
      seekTo(stg.step);
    };
    chips.appendChild(pill);
  });
}

function updateTraceTimelineScrubber(curSec: any) {
  currentTimelineTime = Number(curSec) || 0;
  (document.getElementById('trace-current-time') as any).textContent = formatPreciseTime(curSec);
  const events = reactlogData.events || reactlogData.log || [];
  const curWave = allBursts.slice().reverse().find((w: any) => currentStep >= w.startStep) || allBursts[0];
  activeBurstIndex = curWave ? allBursts.indexOf(curWave) : 0;
  let flushText = !events.length
    ? (reactlogData.summary || 'No recorded activity')
    : curWave
    ? (curWave.isInit ? 'Initial render' : (curWave.humanAction || curWave.triggerLabel || 'Initial render'))
    : 'No recorded activity';
  const ev = events[currentStep];
  const sessionEl = document.getElementById('session-display');
  if (sessionEl) {
    if (hasExplicitSession) {
      sessionEl.hidden = false;
      if (inTestMode) {
        sessionEl.textContent = '(shinytest)';
        sessionEl.removeAttribute('title');
      } else {
        const sess = ev?.session;
        const isGlobal = !sess || sess === 'default';
        sessionEl.textContent = isGlobal ? '(Global)' : `Session ${String(sess).slice(0, 8)}…`;
        sessionEl.title = isGlobal ? 'Global session' : `Session: ${sess}`;
      }
    } else {
      sessionEl.hidden = true;
    }
  }
  if (curWave?.recorded && !curWave.completed) flushText += ' (in progress)';
  if ((ev?.action || ev?.event) === 'userMark') flushText = `Mark: ${ev!.node_label || ev!.label || ev!.details || ''}`;
  const statusText = ev ? (isIdleEvent(ev) ? 'Idle' : ['mark', 'userMark'].includes(ev.action || ev.event || '') ? `User mark${ev.details ? ' · ' + nodeDisplayName(String(ev.details)) : ''}` : (formatEventDetails(ev) || ev.action || ev.event || '')) : 'No events';
  const actionTitle = document.getElementById('action-title')!;
  actionTitle.textContent = statusText;
  actionTitle.title = `${statusText} · ${flushText}`;
  const range = (document.getElementById('scrubber-range') as any);
  const percent = 100 * currentStep / Math.max(1, events.length - 1);
  range.style.setProperty('--progress', `${percent}%`);
  (document.getElementById('timeline-playhead') as any).style.left = `calc(${percent}% - ${3 * percent / 100}px)`;
  range.setAttribute('aria-valuetext', `Step ${currentStep} of ${Math.max(0, events.length - 1)}. ${flushText}. ${statusText}`);

  if (secondaryTimelineMode === 'flush') {
    if (curWave && curWave !== secondaryTimelineTarget) {
      secondaryTimelineTarget = curWave;
      renderSecondaryTimeline();
    } else {
      const pills = Array.from(document.querySelectorAll('.secondary-stage-pill'));
      let activePill: any = null;
      pills.forEach((p: any) => {
        const s = Number(p.dataset.step);
        p.classList.remove('is-active');
        if (currentStep >= s) {
          activePill = p;
        }
      });
      if (activePill) {
        activePill.classList.add('is-active');
      } else if (pills.length > 0) {
        pills[0]!.classList.add('is-active');
      }
    }
  }
}

function nextAction() {
  const events = reactlogData.events || reactlogData.log || [];
  for (let i = currentStep + 1; i < events.length; i++) {
    const ev = events[i]!;
    const act = ev.action || ev.event || '';
    if (ev.phase === 'interaction' && (act === 'inputChange' || act === 'userClick' || act === 'userAction' || act === 'outputUpdated' || act === 'valueChange')) {
      seekTo(i);
      return;
    }
  }
}

function prevAction() {
  const events = reactlogData.events || reactlogData.log || [];
  for (let i = currentStep - 1; i >= 0; i--) {
    const ev = events[i]!;
    const act = ev.action || ev.event || '';
    if (ev.phase === 'interaction' && (act === 'inputChange' || act === 'userClick' || act === 'userAction' || act === 'outputUpdated' || act === 'valueChange')) {
      seekTo(i);
      return;
    }
  }
  seekTo(0);
}

function getCurrentFlushIndex(step = currentStep) {
  if (!allBursts || allBursts.length === 0) return 0;
  for (let i = allBursts.length - 1; i >= 0; i--) {
    if (step >= allBursts[i].startStep) return i;
  }
  return 0;
}

function getActiveFlushNodeIds(wave: any) {
  if (!wave) return new Set();
  const set: Set<any> = new Set();
  if (wave.isInit && !wave.recorded) {
    // A large app defines far more than it runs at startup; show what ran.
    const ran = isLargeGraph()
      ? (reactlogData.events || []).slice(wave.startStep, wave.endStep + 1)
        .filter((ev: any) => ['enter', 'valueChange', 'invalidateStart'].includes(ev.action || ev.event))
        .map((ev: any) => ev.node_id || ev.id)
      : [];
    if (ran.length) return new Set(ran);
    (reactlogData.nodes || []).forEach((n: any) => {
      set.add(n.id);
      set.add(cleanName(n.id));
    });
    return set;
  }
  if (wave.triggerNodeId) {
    set.add(wave.triggerNodeId);
    set.add(cleanName(wave.triggerNodeId));
    (adjDownstream.get(wave.triggerNodeId) || []).forEach((dn: any) => {
      set.add(dn);
      set.add(cleanName(dn));
    });
  }
  (wave.inputs || []).forEach((i: any) => {
    if (i.nodeId) {
      set.add(i.nodeId);
      set.add(cleanName(i.nodeId));
      (adjDownstream.get(i.nodeId) || []).forEach((dn: any) => {
        set.add(dn);
        set.add(cleanName(dn));
      });
    }
    if (i.name) set.add(i.name);
  });
  (wave.calcs || []).forEach((c: any) => {
    if (c.nodeId) {
      set.add(c.nodeId);
      set.add(cleanName(c.nodeId));
      (adjDownstream.get(c.nodeId) || []).forEach((dn: any) => {
        set.add(dn);
        set.add(cleanName(dn));
      });
    }
    if (c.name) set.add(c.name);
  });
  (wave.outputs || []).forEach((o: any) => {
    if (o.nodeId) { set.add(o.nodeId); set.add(cleanName(o.nodeId)); }
    if (o.name) set.add(o.name);
  });
  if (wave.invalidatedNodes) {
    wave.invalidatedNodes.forEach((id: any) => {
      set.add(id);
      set.add(cleanName(id));
    });
  }
  if (wave.inferredExecutions) {
    wave.inferredExecutions.forEach((id: any) => {
      set.add(id);
      set.add(cleanName(id));
    });
  }
  if (wave.observedExecutions) {
    wave.observedExecutions.forEach((id: any) => {
      set.add(id);
      set.add(cleanName(id));
    });
  }
  const directIds = new Set(set);
  (reactlogData.edges || []).forEach((e: any) => {
    if (directIds.has(e.from) || (e.from && directIds.has(cleanName(e.from)))) {
      set.add(e.to);
      set.add(cleanName(e.to));
    }
    if (directIds.has(e.to) || (e.to && directIds.has(cleanName(e.to)))) {
      set.add(e.from);
      set.add(cleanName(e.from));
    }
  });
  return set;
}

function selectFlush(flushIndex: any) {
  if (!allBursts || allBursts.length === 0) return;
  const idx = Math.max(0, Math.min(flushIndex, allBursts.length - 1));
  activeBurstIndex = idx;
  const targetBurst = allBursts[idx];
  if (!targetBurst) return;
  const targetStep = targetBurst.inputs && targetBurst.inputs[0] ? targetBurst.inputs[0].step : targetBurst.startStep;
  seekTo(targetStep);
  if (currentViewMode === 'flush') fitGraph();
}

function isIdleEvent(ev: any) {
  return ev.event !== 'orderingStart' && ['idle', 'queueEmpty'].includes(ev.action || ev.event);
}

function seekTimelineStop(kind: any, direction: any) {
  const stops = direction < 0 ? timelineStops.slice().reverse() : timelineStops;
  const target = stops.find((stop: any) => stop.kind === kind && (direction < 0 ? stop.step < currentStep : stop.step > currentStep));
  if (target) seekTo(target.step);
}

function prevFlush() { seekTimelineStop('idle', -1); }
function nextFlush() { seekTimelineStop('idle', 1); }

function setViewMode(mode: any) {
  currentViewMode = mode;
  const activitySelect = (document.getElementById('activity-select') as any);
  if (activitySelect) activitySelect.value = mode;
  refreshExploration();
  fitGraph();
}

function setPlaybackSpeed(mode: any) {
  const nextMode = mode === 'realtime' ? 'realtime' : 'step';
  const wasPlaying = isPlaying;
  if (wasPlaying) {
    togglePlay();
  }
  playbackSpeed = nextMode;
  const speedSelect = (document.getElementById('playback-speed-select') as any);
  if (speedSelect) speedSelect.value = playbackSpeed;
  if (wasPlaying) {
    togglePlay();
  }
}

function filterFlushStage(stage: any) {
  if (selectedStageFilter === stage) {
    selectedStageFilter = null;
  } else {
    selectedStageFilter = stage;
  }
  document.querySelectorAll('.pipeline-step-item').forEach((el: any) => {
    el.classList.toggle('is-selected-stage', el.id === `pipe-${selectedStageFilter}`);
  });
  renderGraph();
  fitGraph();
}

function toggleCollapseAllModules() {
  toggleSettingsMenu(false);
  const allMods = new Set(filterItems((reactlogData.nodes || []).map(nodeGroup), Boolean));
  if (collapsedModules.size >= allMods.size) {
    collapsedModules.clear();
    autoCollapsedGroups.clear();
  } else {
    allMods.forEach((m: any) => collapsedModules.add(m));
  }
  renderGraph();
  fitGraph();
}

function nodeRoleKey(n: any) {
  if (n.role === 'source' || n.type === 'input') return 'source';
  if (n.role === 'conductor' || n.type === 'calc') return 'conductor';
  const raw = `${n.type || ''} ${n.label || ''} ${n.id || ''}`.toLowerCase();
  if (n.type === 'effect' || raw.includes('reactive.effect') || String(n.id || '').startsWith('effect:')) return 'effect';
  return 'output';
}

function isClientDataNode(n: any) {
  const raw = `${n.id || ''} ${n.label || ''} ${n.name || ''}`.toLowerCase();
  return raw.includes('.clientdata_') || raw.includes('clientdata') || raw.includes('pixelratio');
}

function syncRoleFilterButtons() {
  document.querySelectorAll('.legend-role-btn').forEach((btn: any) => {
    const role = btn.getAttribute('data-role');
    const active = activeRoles.has(role);
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function toggleRoleFilter(role: any) {
  if (activeRoles.has(role)) {
    activeRoles.delete(role);
  } else {
    activeRoles.add(role);
  }
  if (activeRoles.has('effect') || activeRoles.has('output')) activeRoles.add('observer');
  else activeRoles.delete('observer');
  syncRoleFilterButtons();
  refreshExploration();
  fitGraph();
}

function findChangedNodes() {
  const events = reactlogData.events || reactlogData.log || [];
  const boundary = events.findIndex((ev: any) => (ev.action || ev.event) === 'queueEmpty');
  if (boundary < 0) return null;
  const values: Map<any, any> = new Map(), changed: Set<any> = new Set();
  events.forEach((ev: any, index: any) => {
    const action = ev.action || ev.event;
    const id = ev.node_id || ev.reactId || ev.id;
    if (!id || ev.provenance === 'inferred') return;
    if (ev.provenance === 'observed' && (action === 'enter' || ev.event === 'outputUpdated')) {
      changed.add(id);
      return;
    }
    if (!['valueChange', 'inputChange'].includes(action)) return;
    const value = JSON.stringify(ev.value);
    if (values.has(id) ? values.get(id) !== value : index > boundary) changed.add(id);
    values.set(id, value);
  });
  return changed;
}

function toggleChangedNodes() {
  changedNodesOnly = !changedNodesOnly;
  refreshExploration();
  fitGraph();
}

function setClientDataVisibility(mode: any) {
  hideClientData = mode === 'hide';
  const clientSelect = (document.getElementById('clientdata-select') as any);
  if (clientSelect) clientSelect.value = hideClientData ? 'hide' : 'show';
  refreshExploration();
  fitGraph();
}

function toggleClientData() {
  setClientDataVisibility(hideClientData ? 'show' : 'hide');
}

function updateFlushUI() {
  if (!allBursts || allBursts.length === 0) return;
  const curIdx = getCurrentFlushIndex();
  const curWave = allBursts[curIdx] || allBursts[0];
  if (!curWave) return;

  const invCount = curWave.invalidatedNodes ? curWave.invalidatedNodes.size : 0;
  const calcCount = curWave.calcs ? curWave.calcs.length : 0;
  const outCount = curWave.outputs ? curWave.outputs.length : 0;

  const cardTitle = (document.getElementById('flush-card-title') as any);
  if (cardTitle) {
    cardTitle.textContent = `Activity ${curIdx + 1}: ${curWave.isInit ? 'Initialization' : curWave.shortLabel || 'Action'}`;
  }
  const cardTime = (document.getElementById('flush-card-time') as any);
  if (cardTime) {
    const dur = Math.max(0, curWave.endTime - curWave.startTime);
    cardTime.textContent = `${formatTime(curWave.startTime)} (${formatDuration(dur)})`;
  }
  const cardTrigger = (document.getElementById('flush-card-trigger') as any);
  if (cardTrigger) {
    cardTrigger.textContent = curWave.humanAction || curWave.triggerLabel || (curWave.isInit ? 'Application Initialization' : 'Action');
  }
  const cardInv = (document.getElementById('flush-card-invalidated') as any);
  if (cardInv) cardInv.textContent = `${invCount} nodes marked dirty`;
  const cardCalcs = (document.getElementById('flush-card-calcs') as any);
  if (cardCalcs) cardCalcs.textContent = `${calcCount} calcs re-evaluated`;
  const cardOuts = (document.getElementById('flush-card-outputs') as any);
  if (cardOuts) cardOuts.textContent = `Outputs that ran: ${outCount}`;

  const execOrder = (document.getElementById('flush-execution-order') as any);
  if (execOrder) {
    execOrder.innerHTML = '';
    const sequence: any[] = [];
    if (curWave.inputs) curWave.inputs.forEach((i: any) => sequence.push({ role: 'source', nodeId: i.nodeId, name: i.name || i.nodeId, label: 'Trigger Input' }));
    if (curWave.calcs) curWave.calcs.forEach((c: any) => sequence.push({ role: 'conductor', nodeId: c.nodeId, name: c.name || c.nodeId, label: 'Calc' }));
    if (curWave.outputs) curWave.outputs.forEach((o: any) => sequence.push({ role: 'observer', nodeId: o.nodeId, name: o.name || o.nodeId, label: 'Output' }));
    sequence.slice(0, 12).forEach((item: any, sIdx: any) => {
      const row = document.createElement('div');
      row.className = 'flush-order-item';
      const roleColor = item.role === 'source' ? 'var(--source)' : (item.role === 'conductor' ? 'var(--calc)' : 'var(--output)');
      row.innerHTML = `<span class="flush-order-idx">${sIdx + 1}.</span><span class="flush-order-role" style="background:${roleColor}"></span><span style="font-weight:700;">${nodeLabelHTML(nodeIndex.get(item.nodeId) || { label: item.name })}</span><span style="color:var(--text-muted);font-size:0.6rem;margin-left:auto;">${item.label}</span>`;
      row.onclick = () => {
        const matching = nodeIndex.get(item.nodeId) || (reactlogData.nodes || []).find((n: any) => nodeDisplayName(n) === item.name);
        if (matching) selectNode(matching.id);
      };
      execOrder.appendChild(row);
    });
    if (sequence.length > 12) {
      const more = document.createElement('div');
      more.style.cssText = 'color:var(--text-muted);font-size:0.62rem;font-style:italic;padding-left:18px;';
      more.textContent = `+ ${sequence.length - 12} more steps in cascade`;
      execOrder.appendChild(more);
    }
  }

}

function getScopedNodes(step = currentStep) {
  const lineage = getActiveLineageSet();
  const wave = allBursts[getCurrentFlushIndex(step)] || allBursts[0];
  const active = currentViewMode === 'flush' && !focusedNodeId && !focusedEdge && wave ? getActiveFlushNodeIds(wave) : null;
  return filterItems(reactlogData.nodes || [], (n: any) => {
    const roleKey = nodeRoleKey(n);
    if (lineage ? !lineage.has(n.id) : ((!activeRoles.has(roleKey) || !activeRoles.has(n.role)) || (searchQuery && !Number.isFinite(nodeSearchScore(n, searchRawQuery || searchQuery))))) return false;
    if (hideClientData && isClientDataNode(n) && !searchMatchedNodeIds.has(n.id) && n.id !== selectedSearchNodeId) return false;
    if (!showUnused && !searchQuery && unusedNodeIds.has(n.id)) return false;
    if (changedNodesOnly && changedNodeIds && !changedNodeIds.has(n.id)) return false;
    if (active && !active.has(n.id) && !active.has(cleanName(n.id))) return false;
    if (selectedStageFilter && wave) {
      const members = selectedStageFilter === 'invalidated' ? wave.invalidatedNodes || new Set()
        : new Set((selectedStageFilter === 'calcs' ? wave.calcs || [] : wave.outputs || []).map((x: any) => x.nodeId || x.name));
      if (!members.has(n.id) && !members.has(cleanName(n.id))) return false;
    }
    return true;
  });
}

function refreshExploration() {
  renderGraph();
}

function updateFilterState(nodes: any) {
  (document.getElementById('filter-node-count') as any).textContent = `${nodes.length} of ${(reactlogData.nodes || []).length} nodes`;
  const unusedBtn = (document.getElementById('btn-unused-nodes') as any);
  unusedBtn.hidden = !isLargeGraph() || !unusedNodeIds.size || unusedNodeIds.size === (reactlogData.nodes || []).length;
  unusedBtn.textContent = showUnused ? `Hide ${unusedNodeIds.size} unused` : `${unusedNodeIds.size} unused hidden`;
  unusedBtn.setAttribute('aria-pressed', String(!showUnused));
  syncSearchClearButton();
  const clientSelect = (document.getElementById('clientdata-select') as any);
  if (clientSelect) clientSelect.value = hideClientData ? 'hide' : 'show';
  const activitySelect = (document.getElementById('activity-select') as any);
  if (activitySelect) activitySelect.value = currentViewMode;
  const speedSelect = (document.getElementById('playback-speed-select') as any);
  if (speedSelect) speedSelect.value = playbackSpeed;
  syncRoleFilterButtons();
  const chips = (document.getElementById('active-filters') as any);
  chips.replaceChildren();
  const add = (kind: any, label: any, clear: any) => {
    const button = document.createElement('button');
    button.className = 'btn mini'; button.type = 'button';
    button.textContent = label + ' ×'; button.setAttribute('aria-label', `Remove ${kind} filter`);
    button.onclick = () => { clear(); refreshExploration(); };
    chips.appendChild(button);
  };
  if (selectedStageFilter) add('stage', selectedStageFilter, () => { selectedStageFilter = null; });
  if (ALL_ROLES.some((r: any) => !activeRoles.has(r))) add('role', 'Role filter', () => {
    activeRoles = new Set(['source', 'conductor', 'observer', 'effect', 'output']);
  });

  document.querySelectorAll('.pipeline-step-item').forEach((el: any) => el.classList.toggle('is-selected-stage', el.id === `pipe-${selectedStageFilter}`));
  renderEventList();
}

let replayTrace: ReactlogTrace;
let cachedReplayTrace: ReactlogTrace | null = null;
let cachedReplayStep = -2;
let cachedReplayResult: ReturnType<typeof replayGraph> | null = null;
const nodeDefinitionSteps = new Map<string, number>();
const hiddenIsolateRemoveSteps = new Set<number>();

function init() {
  if (Array.isArray(reactlogData) || (reactlogData && (!reactlogData.nodes || !reactlogData.events))) {
    reactlogData = normalizeReactlogData(reactlogData);
  }
  replayTrace = traceForReplay(reactlogData);
  cachedReplayTrace = null;
  cachedReplayStep = -2;
  cachedReplayResult = null;
  nodeDefinitionSteps.clear();
  hiddenIsolateRemoveSteps.clear();
  const isoInvalDepth = new Map<string, number>();
  replayTrace.log.forEach((entry, step) => {
    const { action, reactId } = entry;
    if (action === 'define' && reactId && !nodeDefinitionSteps.has(reactId)) {
      nodeDefinitionSteps.set(reactId, step);
    }
    const isoKey = JSON.stringify([entry.session ?? null, reactId ?? null, entry.ctxId ?? null]);
    if (action === 'isolateInvalidateStart') {
      isoInvalDepth.set(isoKey, (isoInvalDepth.get(isoKey) ?? 0) + 1);
    } else if (action === 'isolateInvalidateEnd') {
      isoInvalDepth.set(isoKey, Math.max(0, (isoInvalDepth.get(isoKey) ?? 0) - 1));
    } else if (action === 'dependsOnRemove' && (isoInvalDepth.get(isoKey) ?? 0) > 0) {
      hiddenIsolateRemoveSteps.add(step);
    }
  });
  const sessions = new Set(
    (reactlogData.events || reactlogData.log || [])
      .map((ev: any) => ev?.session)
      .filter((s: any) => s !== undefined && s !== null && s !== '' && s !== 'default')
  );
  hasExplicitSession = sessions.size > 0;
  initTheme();
  const large = isLargeGraph();
  autoCollapsedGroups.clear();
  if (large) {
    hideClientData = false;
    document.querySelector<HTMLSelectElement>('#clientdata-select')!.value = 'show';
    toggleRecording(false);
    const groups = inferNodeGroups(reactlogData.nodes || [], reactlogData.edges || []);
    (reactlogData.nodes || []).forEach((n) => {
      const group = groups.get(n.id);
      if (group) { n.group = group; autoCollapsedGroups.add(group); }
    });
  }
  linkNodesToSources();
  buildGraphIndices();
  // Hiding every node would leave an empty graph.
  showUnused = !large || unusedNodeIds.size === (reactlogData.nodes?.length ?? 0);
  buildActionWaves();
  changedNodeIds = findChangedNodes();

  const events = reactlogData.events || reactlogData.log || [];

  const scrubber = (document.getElementById('scrubber-range') as any);
  scrubber.max = Math.max(0, events.length - 1);

  showSourceFile(reactlogData.entry_file || Object.keys(reactlogData.sources || {})[0]);
  // A report rendered without the app's source has nothing to show here.
  document.getElementById('source-tab')!.hidden = !rawAppSource && !Object.keys(reactlogData.sources || {}).length;
  initTraceTimeline();
  const availableKeys = new Set<string>(timelineStops.map(({ kind }) => kind));
  if (
    reactlogData.edges?.some((edge) => edge.isolated) ||
    replayTrace.log.some((entry) => entry.action === 'isolateEnter' || entry.isolate)
  ) {
    availableKeys.add('isolated');
  }
  if (replayTrace.log.some((entry) => isSilentCancelEvent(entry.action, entry))) {
    availableKeys.add('cancelled');
  }
  document.querySelectorAll<HTMLElement>('[data-trace-key]').forEach((key) => {
    key.hidden = !availableKeys.has(key.dataset.traceKey ?? '');
  });
  const lastMark = timelineStops.filter(({ kind }) => kind === 'mark').at(-1);
  const firstIdle = timelineStops.find(({ kind }) => kind === 'idle');
  currentViewMode = 'highlight';
  toggleInspector(false);
  seekTo(lastMark?.step ?? firstIdle?.step ?? 0);
  fitGraph();
}

const reactiveStateColors: Record<string, string> = {
  ghost: 'var(--state-ghost)',
  ready: 'var(--state-ready)',
  calculating: 'var(--state-calculating)',
  invalidating: 'var(--state-invalidating)',
  invalidated: 'var(--state-invalidated)',
  frozen: 'var(--state-frozen)',
  error: 'var(--state-error)',
  cancelled: 'var(--state-cancelled)',
};

function isErrorEvent(ev: any) {
  return ev && (typeof ev.error === 'string' || (ev.action || ev.event) === 'outputError');
}

function isCancelledEvent(ev: any) {
  return Boolean(ev && isSilentCancelEvent(ev.action || ev.event, ev));
}

function graphStateAtStep() {
  if (cachedReplayTrace !== replayTrace || cachedReplayStep !== currentStep || !cachedReplayResult) {
    cachedReplayTrace = replayTrace;
    cachedReplayStep = currentStep;
    cachedReplayResult = replayGraph(replayTrace, currentStep);
  }
  return cachedReplayResult;
}

function nodeKind(n: any) {
  if (n.type === 'module') return { label: 'Module', color: 'var(--effect)', lightColor: '#944472', darkColor: '#cc79a7', shape: 'M3.2 0.8H11.2V8.8H9.6V2.4H3.2V0.8ZM0.8 3.2H8.8V11.2H0.8V3.2ZM2.6 5V9.4H7V5H2.6Z', verb: 'run' };
  if (n.render_type === 'plot' || n.render_type === 'image') return { label: 'Plot', color: 'var(--output)', lightColor: '#006b4e', darkColor: '#2eb890', shape: 'M0.8 1H11.2V11H0.8L3.8 6ZM5.2 4.4H8.4V7.6H5.2Z', verb: 'render' };
  if (n.role === 'source' || n.type === 'input') return { label: 'Input', color: 'var(--source)', lightColor: '#005a9c', darkColor: '#56b4e9', shape: 'M0.8 1H8.2L11.2 6L8.2 11H0.8Z', verb: 'change' };
  if (n.role === 'conductor' || n.type === 'calc') return { label: 'Reactive Calc', color: 'var(--calc)', lightColor: '#8a5600', darkColor: '#e69f00', shape: 'M0.8 1H8.2L11.2 6L8.2 11H0.8L3.8 6Z', verb: 'run' };
  if (n.type === 'effect') return { label: /^observe/i.test(String(n.label || '')) ? 'Observer' : 'Effect', color: 'var(--effect)', lightColor: '#944472', darkColor: '#cc79a7', shape: 'M6 1.2L11.2 10.8H0.8Z', verb: 'trigger' };
  return { label: 'Output', color: 'var(--output)', lightColor: '#006b4e', darkColor: '#2eb890', shape: 'M0.8 1H11.2V11H0.8L3.8 6Z', verb: 'render' };
}

function toggleInspector(forceState: any) {
  const sidebar = (document.getElementById('sidebar') as any);
  const shouldOpen = forceState !== undefined ? Boolean(forceState) : sidebar.hidden;
  sidebar.hidden = !shouldOpen;
  const mainView = (document.getElementById('main-view') as any);
  if (mainView) mainView.classList.toggle('is-inspector-open', shouldOpen);
  const inspectBtn = (document.getElementById('btn-inspect-selection') as any);
  if (inspectBtn) inspectBtn.hidden = (!focusedNodeId && !selectedEdge) || shouldOpen;
  for (const id of ['btn-toggle-inspector', 'btn-toggle-inspector-bottom']) {
    const button = (document.getElementById(id) as any);
    button.classList.toggle('is-active', shouldOpen);
    button.setAttribute('aria-expanded', String(shouldOpen));
  }
}

function closeSidebarAndClearSelection() {
  clearNodeSelection();
  toggleInspector(false);
}

function toggleSettingsMenu(forceState: any) {
  const menu = (document.getElementById('settings-menu') as any);
  const btn = (document.getElementById('btn-settings') as any);
  if (!menu || !btn) return;
  const shouldOpen = forceState !== undefined ? Boolean(forceState) : menu.hidden;
  menu.hidden = !shouldOpen;
  btn.setAttribute('aria-expanded', String(shouldOpen));
  btn.classList.toggle('is-active', shouldOpen);
}

function renderRawJsonPanel() {
  const panel = document.getElementById('raw-json-panel');
  const body = document.getElementById('raw-json-body');
  const meta = document.getElementById('raw-json-meta');
  if (!panel || panel.hidden || !body) return;
  const events = reactlogData.events || reactlogData.log || [];
  const ev = events[currentStep];
  if (meta) {
    if (ev) {
      const tSec = ev.time_sec !== undefined ? ev.time_sec : ev.time;
      const parts = [`Step ${currentStep}`];
      if (tSec !== undefined) parts.push(formatPreciseTime(tSec));
      if (hasExplicitSession) {
        const isGlobal = !ev.session || ev.session === 'default';
        parts.push(inTestMode ? '(shinytest)' : (isGlobal ? '(Global)' : `Session ${String(ev.session).slice(0, 8)}…`));
      }
      meta.textContent = parts.join(' · ');
    } else {
      meta.textContent = 'Log entry';
    }
  }
  body.textContent = JSON.stringify(ev ?? {}, null, 2);
}

function toggleRawJsonPanel(forceState?: boolean) {
  const panel = document.getElementById('raw-json-panel');
  const btn = document.getElementById('btn-raw-json');
  if (!panel || !btn) return;
  const shouldOpen = forceState !== undefined ? Boolean(forceState) : Boolean(panel.hidden);
  panel.hidden = !shouldOpen;
  btn.setAttribute('aria-expanded', String(shouldOpen));
  btn.classList.toggle('is-active', shouldOpen);
  if (shouldOpen) renderRawJsonPanel();
}

function showSidebarPanel(panelName: any) {
  toggleInspector(true);
  for (const name of ['timeline', 'source']) {
    (document.getElementById(`${name}-panel`) as any).hidden = name !== panelName;
  }
  (document.getElementById('source-tab') as any).setAttribute('aria-selected', String(panelName === 'source'));
  (document.getElementById('detail-panel-title') as any).textContent = panelName === 'source' ? 'App code' : 'Node details';
  if (panelName === 'source') updateSourceHighlight();
}

function toggleRecording(forceState: any) {
  const panel = (document.getElementById('video-panel') as any);
  if (!panel) return;
  panel.hidden = forceState !== undefined ? !forceState : !panel.hidden;
  (document.getElementById('video-tab') as any).setAttribute('aria-expanded', String(!panel.hidden));
}

function escapeHTML(str: any) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const inTestMode = new URLSearchParams(window.location?.search).get('test') === '1';

function formatDuration(seconds: number) {
  return inTestMode ? '(shinytest)' : `${Math.round(seconds * 1000)}ms`;
}

function formatTime(sec: any) {
  if (inTestMode) return '(shinytest)';
  if (sec === undefined || sec === null) return '';
  const s = Number(sec);
  const mins = Math.floor(s / 60);
  const rem = (s % 60).toFixed(1);
  return `${mins > 0 ? mins + 'm ' : ''}${rem}s`;
}

function formatPreciseTime(sec: any) {
  if (inTestMode) return '(shinytest)';
  if (sec === undefined || sec === null) return '';
  return `${Number(sec).toFixed(4)}s`;
}

function nodeDisplayName(value: any): string {
  if (typeof value === 'string') {
    const map = typeof nodeIndex !== 'undefined' ? nodeIndex : null;
    const node = map ? map.get(value) : null;
    if (node) return nodeDisplayName(node);
    const action = value.match(/^(Recalc: |Render: |Click: )(.+)$/);
    if (action && map && map.has(action[2])) return action[1] + nodeDisplayName(map.get(action[2]));
    if (map && value.includes("'")) {
      return value.replace(/'([^']+)'/g, (match: any, token: any) =>
        map.has(token) ? `'${nodeDisplayName(map.get(token))}'` : match
      );
    }
    return value;
  }
  return String(value?.label || value?.name || value?.id || '');
}

function formatEventDetails(ev: any) {
  if (!ev) return '';
  const act = ev.action || ev.event || '';
  if (isErrorEvent(ev)) {
    const node = nodeDisplayName(ev.node_id || ev.reactId || ev.id || ev.node_label || ev.label || '');
    return `${node ? node + ' failed' : 'Execution failed'}${ev.error ? ': ' + ev.error : ''}`;
  }
  if (isCancelledEvent(ev)) {
    const node = nodeDisplayName(ev.node_id || ev.reactId || ev.id || ev.node_label || ev.label || '');
    return `Early return in '${node || 'node'}': ${ev.reason || 'req(FALSE)'}`;
  }
  if (ev.details) return nodeDisplayName(String(ev.details));
  const nid = ev.node_id || ev.reactId || ev.id || '';
  const lbl = nodeDisplayName(nid || ev.node_label || ev.label || '');
  const fromId = ev.edge_from || ev.depOnReactId || ev.dependsOn || '';
  const toId = ev.edge_to || nid || '';
  if (act === 'dependsOn' && (fromId || toId)) {
    return `Dependency: '${nodeDisplayName(fromId)}' used by '${nodeDisplayName(toId || lbl)}'`;
  }
  if (act === 'dependsOnRemove' && (fromId || toId)) {
    return `Removed dependency: '${nodeDisplayName(fromId)}' used by '${nodeDisplayName(toId || lbl)}'`;
  }
  if (act === 'define' && lbl) return `Defined reactive node '${lbl}'`;
  if ((act === 'invalidate' || act === 'invalidateEnd') && lbl) return `Invalidated '${lbl}'`;
  if (act === 'invalidateStart' && lbl) return `Invalidating '${lbl}'`;
  if ((act === 'valueChange' || act === 'inputChange') && lbl) {
    return ev.value !== undefined && ev.value !== null
      ? `Value change for '${lbl}': ${ev.value}`
      : `Value change for '${lbl}'`;
  }
  if ((act === 'enter' || act === 'wouldEvaluate') && lbl) return `Evaluating '${lbl}'`;
  if ((act === 'exit' || act === 'ordered') && lbl) return `Completed evaluation of '${lbl}'`;
  if (act === 'isolateEnter' && lbl) return `Entering isolate() in '${lbl}'`;
  if (act === 'isolateExit' && lbl) return `Exiting isolate() in '${lbl}'`;
  if (act === 'freeze' && lbl) return `Froze '${lbl}'`;
  if (act === 'thaw' && lbl) return `Thawed '${lbl}'`;
  return lbl ? `Event '${act}' on '${lbl}'` : act;
}

function nodeLabelHTML(node: any, svg = false, maxChars = Infinity) {
  const label = nodeDisplayName(node), moduleName = String(node.module || '');
  let parts = [{ text: label, module: false }];
  if (moduleName) {
    const start = label.indexOf(moduleName);
    parts = start < 0
      ? [{ text: moduleName, module: true }, { text: ' · ' + label, module: false }]
      : [{ text: label.slice(0, start), module: false }, { text: moduleName, module: true }, { text: label.slice(start + moduleName.length), module: false }];
  }
  const length = parts.reduce((total: any, part: any) => total + part.text.length, 0);
  let remaining = length > maxChars ? maxChars - 1 : length;
  const tag = svg ? 'tspan' : 'span';
  const result = parts.map((part: any) => {
    const text = part.text.slice(0, remaining);
    remaining -= text.length;
    return part.module && text
      ? '<' + tag + ' class="module-name">' + escapeHTML(text) + '</' + tag + '>'
      : escapeHTML(text);
  }).join('');
  return result + (length > maxChars ? '…' : '');
}

function graphNodeLabel(node: any) {
  if (node.type === 'module') return nodeLabelHTML(node, true, 28);
  let label = nodeDisplayName(node);
  if (node.module) {
    const [, prefix = '', name = label] = label.match(/^(input[.]|(?:output|calc|effect|reactive)[: ])(.+)$/) || [];
    const namespace = [node.module + '-', node.module + ':'].find((value: any) => name.startsWith(value));
    if (namespace) label = prefix + name.slice(namespace.length);
  }
  const characters = Array.from(label);
  return escapeHTML(characters.length > 28 ? characters.slice(0, 25).join('') + '...' : label);
}

function renderEventList() {
  const list = (document.getElementById('event-list') as any);
  if (!list) return;
  const events = reactlogData.events || reactlogData.log || [];
  const scopedIds = new Set(getScopedNodes().map((n: any) => n.id));
  const scope = JSON.stringify([searchQuery, selectedStageFilter, currentViewMode, [...scopedIds]]);
  if (eventListScope === scope) return;
  eventListScope = scope;
  list.innerHTML = '';
  let visiblePhase: any = null;
  const filtered = searchQuery || selectedStageFilter || currentViewMode === 'flush';
  events.forEach((ev: any, idx: any) => {
    const eventIds = filterItems([ev.node_id || ev.id, ev.edge_from, ev.edge_to], Boolean);
    if (filtered && eventIds.length && !eventIds.some((id: any) => scopedIds.has(id))) return;

    const eventPhase = ev.phase || 'interaction';
    if (eventPhase !== visiblePhase) {
      const phaseLabel = document.createElement('h2');
      phaseLabel.className = 'event-phase-label';
      phaseLabel.textContent = eventPhase === 'init' ? 'Initialization' : 'Recorded actions';
      list.appendChild(phaseLabel);
      visiblePhase = eventPhase;
    }

    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'event-item' + (idx === currentStep ? ' is-current' : '');
    item.setAttribute('data-step', String(idx));
    const nodeId = ev.node_id || ev.id || '';
    const evName = nodeIndex.has(nodeId) ? nodeDisplayName(nodeIndex.get(nodeId)) : nodeDisplayName(ev.node_label || ev.label || ev.event || ev.action);
    const evDetails = formatEventDetails(ev);
    if (nodeId.startsWith('input:')) item.classList.add('kind-input');
    else if (nodeId.startsWith('calc:')) item.classList.add('kind-calc');
    else if (nodeId.startsWith('output:')) item.classList.add('kind-output');
    else if (nodeId.startsWith('effect:')) item.classList.add('kind-effect');
    item.setAttribute('aria-label', `Step ${idx}: ${evName}. ${evDetails}`);
    item.onclick = () => seekTo(idx);

    const header = document.createElement('div');
    header.className = 'event-header';

    const nameWrap = document.createElement('div');
    nameWrap.className = 'event-name-wrap';

    const stepSpan = document.createElement('span');
    stepSpan.className = 'event-step';
    stepSpan.textContent = `#${idx}`;

    const nameSpan = document.createElement('span');
    nameSpan.className = 'event-name';
    nameSpan.innerHTML = nodeIndex.has(nodeId) ? nodeLabelHTML(nodeIndex.get(nodeId)) : escapeHTML(evName);

    nameWrap.appendChild(stepSpan);
    nameWrap.appendChild(nameSpan);

    const badgesWrap = document.createElement('div');
    badgesWrap.className = 'event-badges';

    const tVal = ev.time_sec !== undefined ? ev.time_sec : ev.time;
    if (tVal !== undefined && tVal > 0) {
      const timeSpan = document.createElement('span');
      timeSpan.className = 'event-time';
      timeSpan.textContent = formatTime(tVal);
      badgesWrap.appendChild(timeSpan);
    }

    const provBadge = document.createElement('span');
    const prov = ev.provenance === 'inferred' ? 'inferred' : 'observed';
    provBadge.className = `event-badge provenance-${prov}`;
    provBadge.innerHTML = `${prov === 'observed' ? ICONS.eye : ICONS.zap} ${prov.toUpperCase()}`;
    badgesWrap.appendChild(provBadge);

    const badge = document.createElement('span');
    badge.className = `event-badge ${ev.status || 'idle'}`;
    badge.textContent = isIdleEvent(ev) ? 'Idle' : (reactiveEventState(ev.action || ev.event, ev.error) || ev.status || ev.action || ev.event);
    badgesWrap.appendChild(badge);

    header.appendChild(nameWrap);
    header.appendChild(badgesWrap);

    const details = document.createElement('div');
    details.className = 'event-details';
    details.textContent = evDetails;

    item.appendChild(header);
    item.appendChild(details);
    list.appendChild(item);
  });
}

function inspectorName(node: ReactlogNode | string) {
  const label = nodeDisplayName(node).replace(/\s+/g, ' ').trim();
  return label.length > 52 ? label.slice(0, 51).trimEnd() + '…' : label;
}

function explainWhyNodeRan(nodeId: any, stepIdx: any) {
  const events = reactlogData.events || reactlogData.log || [];
  if (!nodeId) return null;

  const targetNode = nodeIndex.get(nodeId);
  if (!targetNode) return null;

  const kind = nodeKind(targetNode);
  const questionVerb = kind.verb || 'run';

  let curWave = allBursts.find((w: any) => stepIdx >= w.startStep && stepIdx <= w.endStep) || allBursts[0];
  if (!curWave && allBursts.length > 0) curWave = allBursts[0];

  const burstEvents = (curWave && events.length > 0)
    ? events.slice(curWave.startStep, curWave.endStep + 1)
    : events;

  const targetLabel = nodeDisplayName(targetNode);
  const cleanTargetName = cleanName(targetLabel);
  const cleanTargetId = cleanName(targetNode.name || targetNode.id);
  const burstEventForNode = burstEvents.find((e: any) => {
    // Dropping a dependency (e.g. an isolated read being invalidated) is not a run.
    if (e.event === 'dependsOnRemove') return false;
    const eid = e.node_id || e.id || '';
    return eid === nodeId || cleanName(eid) === cleanTargetId || cleanName(eid) === cleanTargetName || (e.node_label && (cleanName(e.node_label) === cleanTargetName || cleanName(e.node_label) === cleanTargetId));
  });

  const ranInBurst = Boolean(curWave && (curWave.isInit || burstEventForNode));
  const directParents = Array.from(adjUpstream.get(nodeId) || []).map((p: any) => nodeIndex.get(p) || { id: p, label: nodeDisplayName(p) });

  if (ranInBurst) {
    const question = 'Why it ran';
    const execTime = (burstEventForNode && (burstEventForNode.time_sec !== undefined ? burstEventForNode.time_sec : burstEventForNode.time))
      || (curWave ? curWave.time : 0);

    const executedNamesInBurst: Set<any> = new Set();
    burstEvents.forEach((e: any) => {
      const eid = e.node_id || e.id || '';
      if (eid) {
        executedNamesInBurst.add(eid);
        executedNamesInBurst.add(cleanName(eid));
      }
      if (e.node_label) executedNamesInBurst.add(cleanName(e.node_label));
    });

    const activeParents = filterItems(directParents, (p: any) =>
      executedNamesInBurst.has(p.id) ||
      executedNamesInBurst.has(cleanName(p.name || p.id)) ||
      executedNamesInBurst.has(cleanName(nodeDisplayName(p)))
    );
    const inactiveParents = filterItems(directParents, (p: any) => !activeParents.includes(p));

    let narrative: string;
    if (targetNode.role === 'source' || targetNode.type === 'input') {
      const valChange = curWave && curWave.humanAction ? curWave.humanAction : targetLabel;
      narrative = `<p>Changed at ${escapeHTML(formatTime(execTime))}.</p><p title="${escapeHTML(valChange)}">${escapeHTML(inspectorName(valChange))}</p>`;
    } else {
      narrative = `<p>Ran at ${escapeHTML(formatTime(execTime))}.</p>`;
      if (activeParents.length > 0) {
        narrative += `<div class="why-section-title">Immediate causes:</div><ul class="why-causes-list">${activeParents.map((p: any) => '<li><strong>' + escapeHTML(inspectorName(p)) + '</strong> recalculated</li>').join('')}</ul>`;
      } else if (directParents.length > 0) {
        narrative += `<div class="why-section-title">Immediate causes:</div><ul class="why-causes-list">${directParents.map((p: any) => '<li><strong>' + escapeHTML(inspectorName(p)) + '</strong> changed</li>').join('')}</ul>`;
      } else if (curWave && curWave.humanAction) {
        narrative += `<div class="why-section-title">Immediate causes:</div><ul class="why-causes-list"><li><strong>${escapeHTML(inspectorName(curWave.humanAction))}</strong></li></ul>`;
      }
      if (inactiveParents.length > 0) {
        narrative += `<div class="why-section-title" style="margin-top:0.4rem;opacity:0.75">Other potential dependencies:</div><div style="font:500 0.68rem var(--mono);color:var(--text-muted)">${inactiveParents.map((p: any) => escapeHTML(inspectorName(p))).join(', ')}</div>`;
      }
    }

    return {
      nodeId,
      targetLabel,
      question,
      time: execTime,
      narrative,
      directParents: activeParents.length > 0 ? activeParents : directParents,
      targetNode,
      ranInBurst: true
    };
  } else {
    const actionName = curWave ? (curWave.humanAction || curWave.triggerLabel || 'this action') : 'this action';
    const question = 'Why it did not run';

    let lastExec: any = null;
    for (let i = (curWave ? curWave.startStep - 1 : stepIdx); i >= 0; i--) {
      const e = events[i]!;
      const eid = e.node_id || e.id || '';
      if (eid === nodeId || cleanName(eid) === cleanTargetId || cleanName(eid) === cleanTargetName) {
        lastExec = e;
        break;
      }
    }

    let upstreamNote = 'No upstream dependencies were invalidated in this action.';
    if (curWave && curWave.invalidatedNodes && curWave.invalidatedNodes.size > 0) {
      const invParents = filterItems(directParents, (p: any) => curWave.invalidatedNodes.has(p.id));
      if (invParents.length > 0) {
        upstreamNote = `Upstream dependencies invalidated: ${invParents.map((p: any) => escapeHTML(inspectorName(p))).join(', ')}`;
      }
    }
    let narrative = `<p>Did not ${questionVerb} during ${escapeHTML(inspectorName(actionName))}.</p><p>${upstreamNote}</p>`;
    if (lastExec) {
      const lastTime = lastExec.time_sec !== undefined ? lastExec.time_sec : (lastExec.time || 0);
      narrative += `<div style="display:flex;align-items:center;justify-content:space-between;margin-top:0.3rem"><span style="font:500 0.66rem var(--mono);color:var(--text-muted)">Last ran at ${escapeHTML(formatTime(lastTime))}</span><button type="button" class="btn mini" data-seek-step="${lastExec.step}">Jump to run</button></div>`;
    }
    if (directParents.length > 0) {
      narrative += `<div class="why-section-title" style="margin-top:0.5rem">Potential dependencies:</div><div style="font:500 0.68rem var(--mono);color:var(--text-muted)">${directParents.map((p: any) => escapeHTML(inspectorName(p))).join(', ')}</div>`;
    }

    return {
      nodeId,
      targetLabel,
      question,
      time: null,
      narrative,
      directParents: [],
      targetNode,
      ranInBurst: false
    };
  }
}

function renderInspector() {
  const events = reactlogData.events || reactlogData.log || [];
  const ev = events[currentStep] || {};
  const currentEventNodeId = ev.node_id || ev.id;
  const targetNodeId = selectedNodeId || currentEventNodeId;
  const node = targetNodeId ? nodeIndex.get(targetNodeId) : null;
  renderPlotPreview(node);

  const whyTitle = (document.getElementById('why-title') as any);
  const whyStory = (document.getElementById('why-story') as any);
  const labelDetails = document.querySelector<HTMLDetailsElement>('#insp-label-details')!;
  const fullLabel = document.getElementById('insp-full-label')!;
  const filterBtn = document.getElementById('btn-filter-lineage')!;

  if (selectedEdge && !selectedNodeId) {
    renderPlotPreview(null);
    filterBtn.hidden = true;
    labelDetails.hidden = true;
    const valueEl = document.getElementById('insp-value');
    if (valueEl) {
      valueEl.hidden = true;
      valueEl.textContent = '';
    }
    const fromLbl = inspectorName(selectedEdge.from);
    const toLbl = inspectorName(selectedEdge.to);
    const replayState = graphStateAtStep();
    const rawKey = JSON.stringify([selectedEdge.from, selectedEdge.to]);
    const isIsolated = replayState.isolatedEdges.has(rawKey);
    const isPersistent = replayState.persistentActiveEdges.has(rawKey);
    const edgeKindLabel = isIsolated && !isPersistent
      ? 'Isolated dependency'
      : isIsolated && isPersistent
      ? 'Dependency + isolated dependency'
      : isPersistent
      ? 'Dependency'
      : 'Inactive dependency';
    whyTitle.textContent = `${fromLbl} → ${toLbl}`;
    whyStory.innerHTML = `<p><strong>${escapeHTML(toLbl)}</strong> depends on <strong>${escapeHTML(fromLbl)}</strong>.</p>`;
    document.getElementById('insp-title')!.textContent = `${fromLbl} → ${toLbl}`;
    document.getElementById('insp-meta-line')!.textContent = '';
    const runsEl = (document.getElementById('insp-runs-badge') as any);
    if (runsEl) runsEl.textContent = '';
    document.getElementById('insp-type')!.textContent = edgeKindLabel;
    for (const [sectionId, listId, targetRep] of [
      ['insp-upstream-section', 'insp-upstream-list', selectedEdge.from],
      ['insp-downstream-section', 'insp-downstream-list', selectedEdge.to],
    ] as const) {
      document.getElementById(sectionId)!.hidden = false;
      const list = document.getElementById(listId)!;
      const ids = resolveRepresentativeMembers(targetRep);
      list.replaceChildren(...ids.map(id => {
        const connection = nodeIndex.get(id) || id;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'conn-pill';
        button.title = nodeDisplayName(connection);
        button.textContent = inspectorName(connection);
        button.onclick = () => selectNode(id);
        return button;
      }));
    }
    const drawer = document.getElementById('insp-source-drawer');
    if (drawer) drawer.hidden = true;
  } else if (node) {
    const explanation = explainWhyNodeRan(node.id, currentStep);
    const replayState = graphStateAtStep();
    if (explanation) {
      const cancelInfo = replayState.states.get(node.id) === 'cancelled'
        ? replayState.cancelledInfo.get(node.id)
        : undefined;
      if (cancelInfo) {
        whyTitle.textContent = 'Why it stopped early';
        const causeNote = cancelInfo.origin
          ? `<p>Stopped silently via <strong>${escapeHTML(cancelInfo.reason || 'req(FALSE)')}</strong>.</p>`
          : `<p>Propagated silent cancellation from <strong>${escapeHTML(inspectorName(cancelInfo.cause || 'upstream'))}</strong>.</p>`;
        whyStory.innerHTML = causeNote + explanation.narrative;
      } else {
        whyTitle.textContent = explanation.question;
        whyStory.innerHTML = explanation.narrative;
      }
    }

    const kind = nodeKind(node);
    const label = nodeDisplayName(node);
    const shortLabel = inspectorName(node);
    document.getElementById('insp-title')!.innerHTML = nodeLabelHTML({ ...node, label: shortLabel });
    if (fullLabel.textContent !== label) labelDetails.open = false;
    fullLabel.textContent = label;
    labelDetails.hidden = label === shortLabel;
    const execCounts = getNodeExecutionCounts();
    const execCount = execCounts.get(node.id) || 0;
    document.getElementById('insp-meta-line')!.textContent = [node.source_file, node.line && `Line ${node.line}`].filter(Boolean).join(' · ');
    const runsEl = (document.getElementById('insp-runs-badge') as any);
    if (runsEl) {
      runsEl.textContent = execCount > 0 ? `${execCount} run${execCount === 1 ? '' : 's'}` : '';
    }

    for (const [direction, adjacent] of [['downstream', adjDownstream], ['upstream', adjUpstream]] as const) {
      const section = document.getElementById('insp-' + direction + '-section')!;
      const list = document.getElementById('insp-' + direction + '-list')!;
      const ids = [...(adjacent.get(node.id) || [])];
      section.hidden = ids.length === 0;
      list.replaceChildren(...ids.map(id => {
        const connection = nodeIndex.get(id) || id;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'conn-pill';
        button.title = nodeDisplayName(connection);
        button.textContent = inspectorName(connection);
        button.onclick = () => selectNode(id);
        return button;
      }));
    }

    document.getElementById('insp-type')!.textContent = kind.label;
    const valueEl = document.getElementById('insp-value');
    if (valueEl) {
      const val = graphStateAtStep().values.get(node.id);
      const showVal = val !== undefined && val !== '' && (node.role === 'source' || node.type === 'input' || val !== 'NULL');
      valueEl.hidden = !showVal;
      valueEl.textContent = showVal ? `Value: ${val}` : '';
    }
    filterBtn.hidden = false;
    renderInlineSource(node);
  } else if (ev) {
    filterBtn.hidden = true;
    labelDetails.hidden = true;
    const valueEl = document.getElementById('insp-value');
    if (valueEl) {
      valueEl.hidden = true;
      valueEl.textContent = '';
    }

    const evTitle = nodeDisplayName(ev.node_id || ev.id || ev.node_label || ev.label || ev.action || ev.event);
    whyTitle.textContent = evTitle;
    whyStory.innerHTML = `<p>${escapeHTML(formatEventDetails(ev) || 'Step #' + currentStep)}</p>`;

    (document.getElementById('insp-title') as any).textContent = evTitle;
    document.getElementById('insp-meta-line')!.textContent = '';
    const runsEl = (document.getElementById('insp-runs-badge') as any);
    if (runsEl) runsEl.textContent = '';
    const inspType = (document.getElementById('insp-type') as any);
    if (inspType) inspType.textContent = ev.phase === 'init' ? 'Initialization event' : (ev.action || 'Event');
    (document.getElementById('insp-upstream-section') as any).hidden = true;
    (document.getElementById('insp-downstream-section') as any).hidden = true;
  }
}

const pythonKeywords = new Set(["False", "None", "True", "and", "as", "assert", "async", "await", "break", "class", "continue", "def", "del", "elif", "else", "except", "finally", "for", "from", "global", "if", "import", "in", "is", "lambda", "nonlocal", "not", "or", "pass", "raise", "return", "try", "while", "with", "yield"]);
const rKeywords = new Set(["if", "else", "repeat", "while", "function", "for", "in", "next", "break", "return", "TRUE", "FALSE", "NULL", "NA", "NaN", "Inf", "library", "require"]);
const highlightedSourceCache: Map<any, any> = new Map();

// `filename` picks the keyword list: R for `.R` files, Python otherwise.
function highlightedSourceLines(source: any, filename = '') {
  if (highlightedSourceCache.has(source)) return highlightedSourceCache.get(source);
  const keywords = /\.r$/i.test(filename) ? rKeywords : pythonKeywords;
  // Tokenize the whole file so triple-quoted strings keep their color across lines.
  // Escape every token before adding our own spans; imported JSON contains raw code.
  const tokens = /#[^\r\n]*|[rRuUbBfF]{0,2}(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\r\n])*"|'(?:\\.|[^'\\\r\n])*')|\b(?:0[xX][\da-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|\d[\d_]*(?:\.[\d_]*)?(?:[eE][+-]?[\d_]+)?[jJ]?)|\b[A-Za-z_]\w*\b|[-+*/%=<>!&|^~:@.,;()[\]{}]/g;
  let markup = '', cursor = 0;
  for (const match of source.matchAll(tokens)) {
    const token = match[0];
    markup += escapeHTML(source.slice(cursor, match.index));
    let kind = '';
    if (token.startsWith('#')) kind = 'comment';
    else if (/^[rRuUbBfF]{0,2}["']/.test(token)) kind = 'string';
    else if (/^\d/.test(token)) kind = 'number';
    else if (keywords.has(token)) kind = 'keyword';
    else if (!/^\w/.test(token)) kind = 'operator';
    // Close spans on each line so snippets can be sliced without broken markup.
    markup += token.split('\n').map((part: any) => kind && part
      ? `<span class="syntax-${kind}">${escapeHTML(part)}</span>` : escapeHTML(part)).join('\n');
    cursor = match.index + token.length;
  }
  markup += escapeHTML(source.slice(cursor));
  const lines = markup.split('\n');
  if (lines.at(-1) === '') lines.pop();
  highlightedSourceCache.set(source, lines);
  return lines;
}

function sourceLineHTML(content: any, lineNum: any, active = false) {
  return `<div class="source-line${active ? ' is-active' : ''}" data-line="${lineNum}"><span class="source-line-num" aria-hidden="true">${lineNum}</span><span class="source-line-content">${content}</span></div>`;
}

let displayedSourceFile = '';

function nodeSource(node: any) {
  return (reactlogData.sources || {})[node?.source_file] || rawAppSource;
}

function showSourceFile(filename: any) {
  const sources = reactlogData.sources || {};
  if (!Object.prototype.hasOwnProperty.call(sources, filename)) return;
  const selector = (document.getElementById('source-file-select') as any);
  selector.replaceChildren();
  // Files in folders are grouped by their top folder, e.g. one group per package.
  const groups: Map<string, HTMLElement> = new Map();
  Object.keys(sources).forEach((name: any) => {
    const option = document.createElement('option');
    const slash = name.indexOf('/');
    option.value = name; option.textContent = slash < 0 ? name : name.slice(slash + 1);
    if (slash < 0) { selector.appendChild(option); return; }
    const folder = name.slice(0, slash);
    if (!groups.has(folder)) {
      const group = document.createElement('optgroup');
      group.label = folder;
      groups.set(folder, group);
      selector.appendChild(group);
    }
    groups.get(folder)!.appendChild(option);
  });
  selector.hidden = false;
  selector.value = filename;
  displayedSourceFile = filename;
  const code = (document.querySelector('#source-panel code') as any);
  code.innerHTML = highlightedSourceLines(sources[filename], filename).map((line: any, i: any) => sourceLineHTML(line, i + 1)).join('');
}

function renderInlineSource(node: any) {
  const drawer = (document.getElementById('insp-source-drawer') as any);
  const codeBlock = (document.getElementById('insp-source-code') as any);
  const refsBlock = (document.getElementById('insp-source-refs') as any);
  const source = nodeSource(node);
  if (!drawer || !codeBlock || !source) return;

  if (!node.line) {
    drawer.hidden = true;
    return;
  }

  drawer.hidden = false;
  const lines = highlightedSourceLines(source, node.source_file || '');
  const startLine = Math.max(0, node.line - 1);
  const endLine = Math.min(lines.length, startLine + 4);

  let snippetHtml = '';
  for (let i = startLine; i < endLine; i++) {
    const lineNum = i + 1;
    snippetHtml += sourceLineHTML(lines[i], lineNum, lineNum === node.line);
  }
  codeBlock.querySelector('code').innerHTML = snippetHtml;

  if (refsBlock) {
    const children = Array.from(adjDownstream.get(node.id) || []);
    if (children.length > 0) {
      refsBlock.hidden = false;
      const refButtons = children.map((c: any) => {
        const cNode = nodeIndex.get(c);
        const lbl = cNode ? nodeDisplayName(cNode) : nodeDisplayName(c);
        const lineStr = Number.isInteger(cNode?.line) ? ` · line ${cNode.line}` : '';
        return `<button type="button" class="conn-pill" data-node-id="${escapeHTML(c)}">${escapeHTML(lbl)}${lineStr}</button>`;
      }).join(' ');
      refsBlock.innerHTML = `<span>Referenced by:</span> ${refButtons}`;
    } else {
      refsBlock.hidden = true;
    }
  }
}

function toggleSourceDrawer() {
  const codeBlock = (document.getElementById('insp-source-code') as any);
  const arrow = (document.getElementById('source-drawer-arrow') as any);
  const btn = (document.getElementById('btn-toggle-source-drawer') as any);
  if (!codeBlock || !arrow || !btn) return;
  isSourceDrawerOpen = !isSourceDrawerOpen;
  codeBlock.hidden = !isSourceDrawerOpen;
  arrow.textContent = isSourceDrawerOpen ? '▴' : '▾';
  btn.setAttribute('aria-expanded', String(isSourceDrawerOpen));
}

function selectNode(nodeId: any) {
  selectedEdge = null;
  selectedNodeId = nodeId;
  focusedNodeId = nodeId;
  renderInspector();
  renderGraph();
  updateSourceHighlight();
  updateTraceTimelineScrubber(getCurrentStepTime());
}

function selectEdge(fromRep: string, toRep: string) {
  selectedEdge = { from: fromRep, to: toRep };
  focusedNodeId = null;
  selectedNodeId = null;
  renderInspector();
  renderGraph();
  updateSourceHighlight();
  updateTraceTimelineScrubber(getCurrentStepTime());
}

function clearNodeSelection() {
  focusedNodeId = null;
  selectedNodeId = null;
  selectedEdge = null;
  if (selectedSearchNodeId || focusedEdge) {
    selectedSearchNodeId = null;
    focusedEdge = null;
    searchQuery = '';
    searchRawQuery = '';
    (document.getElementById('search-input') as any).value = '';
  }
  if (secondaryTimelineMode === 'node') {
    closeSecondaryTimeline();
  }
  renderInspector();
  renderGraph();
  updateSourceHighlight();
  updateTraceTimelineScrubber(getCurrentStepTime());
}

const collapsedModules: Set<any> = new Set();
// Inferred groups start collapsed, but only while the view is too big to read.
const autoCollapsedGroups: Set<string> = new Set();
let autoCollapseActive = false;

function isCollapsed(name: any) {
  return collapsedModules.has(name) || (autoCollapseActive && autoCollapsedGroups.has(name));
}

const layoutCache: Map<string, BoxLayout> = new Map();

// Stepping through the timeline redraws the same graph, so keep its layout.
function cachedLayout(nodes: { id: string; box: string }[], edges: any[], size: { width: number; height: number }) {
  // Aim for the shape of the graph area, so a wide screen gets a wide graph.
  const svg = document.getElementById('reactlog-svg')!;
  const shape = svg.clientWidth && svg.clientHeight ? svg.clientWidth / svg.clientHeight : 1.6;
  const aspect = Math.round(Math.min(3, Math.max(1.2, shape)) * 4) / 4;
  const key = JSON.stringify([aspect, nodes, edges.map((e: any) => [e.from, e.to])]);
  let layout = layoutCache.get(key);
  if (!layout) {
    if (layoutCache.size >= 12) layoutCache.clear();
    layout = layoutBoxes(nodes, edges, size, aspect);
    layoutCache.set(key, layout);
  }
  return layout;
}

// A smooth curve through the layout's points that leaves and enters each one
// horizontally. The layout is offset by the same amount as the nodes.
function edgePath(route: Point[]) {
  const points = route.map((p) => ({ x: p.x + 50, y: p.y + 78 }));
  let d = `M ${points[0]!.x} ${points[0]!.y}`;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1]!, b = points[i]!, reach = (b.x - a.x) / 2;
    d += ` C ${a.x + reach} ${a.y} ${b.x - reach} ${b.y} ${b.x} ${b.y}`;
  }
  return d;
}

// Show only one module's nodes, opened up, through the search box.
function filterToModule(name: string) {
  collapsedModules.delete(name);
  autoCollapsedGroups.delete(name);
  selectedSearchNodeId = null;
  focusedNodeId = null;
  selectedNodeId = null;
  selectedEdge = null;
  focusedEdge = null;
  const query = 'module:' + name;
  (document.getElementById('search-input') as any).value = query;
  handleSearch(query, true);
  closeSearchChoices();
}

// Auto highlight follows one node at a time: the first to start invalidating
// until it has finished, or the first to start calculating until it is ready.
// Nodes that start and finish inside that span do not take the highlight.
function autoHighlightNode(step: number): string | null {
  const events = replayTrace.log;
  const wave = allBursts[getCurrentFlushIndex(step)];
  let held: { id: string; until: string } | null = null;
  for (let i = Math.max(0, wave?.startStep ?? 0); i <= step && i < events.length; i++) {
    const event = events[i]!, id = event.reactId;
    if (!id) continue;
    if (!held && (event.action === 'invalidateStart' || event.action === 'enter')) {
      held = { id, until: event.action === 'enter' ? 'exit' : 'invalidateEnd' };
    } else if (held && held.id === id && event.action === held.until && i < step) {
      held = null;
    }
  }
  return held && nodeIndex.has(held.id) ? held.id : null;
}

function toggleModule(name: any) {
  if (isCollapsed(name)) { collapsedModules.delete(name); autoCollapsedGroups.delete(name); }
  else collapsedModules.add(name);
  renderGraph(); fitGraph();
}

function renderPlotPreview(node: any) {
  const panel = (document.getElementById('insp-plot') as any);
  const img = (document.getElementById('insp-plot-image') as any);
  const caption = (document.getElementById('insp-plot-caption') as any);
  const events = reactlogData.events || reactlogData.log || [];
  const preview = node && events.slice(0, currentStep + 1).reverse().find((e: any) => e.node_id === node.id && e.plot);
  panel.hidden = !node || (node.render_type !== 'plot' && node.render_type !== 'image' && !preview);
  img.hidden = !preview;
  img.removeAttribute('src');
  if (preview && /^data:image\/(png|jpeg|gif|webp);base64,/.test(preview.plot.src)) {
    img.src = preview.plot.src;
    img.alt = preview.plot.alt || node.label;
    caption.textContent = `Recorded plot · ${Number(preview.time_sec || 0).toFixed(2)}s`;
  } else {
    img.hidden = true;
    caption.textContent = 'No plot captured at this step. Record the app to preview rendered plots here.';
  }
}

function getNodeExecutionCounts() {
  const counts: Map<any, any> = new Map();
  const events = reactlogData.events || reactlogData.log || [];
  events.forEach((ev: any) => {
    const nid = ev.node_id || ev.id;
    if (!nid) return;
    if (ev.event === 'enter' || ev.event === 'ordered' || ev.event === 'outputUpdated' || ev.event === 'inputChange' || ev.event === 'assumeValue') {
      counts.set(nid, (counts.get(nid) || 0) + 1);
    }
  });
  return counts;
}

function toggleShortcutsModal() {
  const modal = (document.getElementById('shortcuts-modal') as any);
  if (!modal) return;
  const isHidden = modal.hidden;
  modal.hidden = !isHidden;
  if (isHidden) {
    modal.querySelector('.modal-close-btn')?.focus();
  }
}

function getNodeShapePath(n: any, p: any, width: any, height: any) {
  const role = n.role || n.type;
  const x0 = p.x - width / 2;
  const x1 = p.x + width / 2;
  const y0 = p.y - height / 2;
  const y1 = p.y + height / 2;
  const ym = p.y;
  const wc = 20;

  if (n.type === 'module') {
    return `M ${x0} ${y0} H ${x1} V ${y1} H ${x0} Z`;
  }
  if (role === 'source' || n.type === 'input') {
    return `M ${x0} ${y0} H ${x1 - wc} L ${x1} ${ym} L ${x1 - wc} ${y1} H ${x0} Z`;
  }
  if (role === 'conductor' || n.type === 'calc') {
    return `M ${x0} ${y0} H ${x1 - wc} L ${x1} ${ym} L ${x1 - wc} ${y1} H ${x0} L ${x0 + wc} ${ym} Z`;
  }
  return `M ${x0} ${y0} H ${x1} V ${y1} H ${x0} L ${x0 + wc} ${ym} Z`;
}

function graphRepresentative(node: ReactlogNode) {
  const group = nodeGroup(node);
  return group && isCollapsed(group) ? `module:${group}` : node.id;
}

let hoverHighlightFrame = 0;

function showNodeCallout(nodeId: string | null) {
  const callout = document.getElementById('graph-node-callout');
  const container = document.getElementById('graph-container');
  const svg = document.getElementById('reactlog-svg');
  if (!callout || !container || !svg || !nodeId) {
    if (callout) callout.hidden = true;
    return;
  }
  const nodeEl = Array.from(svg.querySelectorAll<HTMLElement>('.graph-node')).find(el => el.dataset.id === nodeId);
  if (!nodeEl) {
    callout.hidden = true;
    return;
  }
  const node = nodeIndex.get(nodeId);
  const fullLabel = node
    ? nodeDisplayName(node)
    : (nodeId.startsWith('module:') ? `Module ${nodeId.slice(7)}` : nodeDisplayName(nodeId));
  const replay = graphStateAtStep();
  const role = node ? (node.role || node.type) : 'module';
  const isSource = role === 'source' || node?.type === 'input';
  const liveVal = isSource ? replay.values.get(nodeId) : undefined;
  const duration = !isSource ? replay.calculationTimes.get(nodeId) : undefined;
  const showDuration = duration !== undefined && document.documentElement.dataset.calculationTime !== 'false';
  const state = replay.states.get(nodeId);
  const cancelInfo = state === 'cancelled' ? replay.cancelledInfo.get(nodeId) : undefined;
  const isIsolated = replay.isolatedNodes.has(nodeId);

  let html = `<pre class="callout-label">${escapeHTML(fullLabel)}</pre>`;
  if (liveVal !== undefined && liveVal !== '') {
    html += `<div class="callout-section"><div class="callout-heading">Value</div><pre class="callout-value">${escapeHTML(liveVal)}</pre></div>`;
  }
  if (showDuration) {
    html += `<div class="callout-section"><div class="callout-meta">Calculation Time: ${escapeHTML(formatDuration(duration))}</div></div>`;
  }
  if (cancelInfo || isIsolated) {
    const bits: string[] = [];
    if (isIsolated) bits.push('Isolated');
    if (cancelInfo) {
      bits.push(cancelInfo.origin ? `Early return (${cancelInfo.reason || 'req(FALSE)'})` : `Early return (from ${nodeDisplayName(cancelInfo.cause || 'upstream')})`);
    }
    html += `<div class="callout-section"><div class="callout-meta">${escapeHTML(bits.join(' · '))}</div></div>`;
  }

  callout.innerHTML = html;
  callout.hidden = false;

  const containerRect = container.getBoundingClientRect();
  const nodeRect = nodeEl.getBoundingClientRect();
  const calloutRect = callout.getBoundingClientRect();
  const pad = 12;
  const maxLeft = Math.max(pad, containerRect.width - calloutRect.width - pad);
  const left = Math.min(maxLeft, Math.max(pad, nodeRect.left - containerRect.left));
  let top = nodeRect.bottom - containerRect.top + 8;
  if (top + calloutRect.height + pad > containerRect.height && (nodeRect.top - containerRect.top - calloutRect.height - 8) >= pad) {
    top = nodeRect.top - containerRect.top - calloutRect.height - 8;
  }
  top = Math.max(pad, Math.min(Math.max(pad, containerRect.height - calloutRect.height - pad), top));
  callout.style.left = `${Math.round(left)}px`;
  callout.style.top = `${Math.round(top)}px`;
}

function updateActiveCallout() {
  if (activeHoverTarget?.kind === 'node') {
    showNodeCallout(activeHoverTarget.id);
  } else if (activeHoverTarget?.kind === 'edge') {
    showNodeCallout(null);
  } else {
    showNodeCallout(focusedNodeId || null);
  }
}

function renderGraph() {
  const svg = (document.getElementById('graph-content') as any);
  if (!svg) return;
  cancelAnimationFrame(hoverHighlightFrame);
  if (hoverDebounceTimer) {
    clearTimeout(hoverDebounceTimer);
    hoverDebounceTimer = null;
  }
  activeHoverTarget = null;
  svg.classList.remove('has-hover-highlight');
  svg.innerHTML = '';
  const isLight = getActiveTheme() === 'light';
  const visibleNodes: any[] = [];
  const representatives: Map<any, any> = new Map();
  const moduleNodes: Map<any, any> = new Map();
  const hasExplicitSticky = Boolean(focusedNodeId || selectedEdge);
  // A node or edge the user picked wins over the one Auto highlight follows.
  const autoNodeId = !hasExplicitSticky && currentViewMode === 'highlight' ? autoHighlightNode(currentStep) : null;
  const focusId = focusedNodeId || autoNodeId;
  const focusedNodes = selectedEdge
    ? collectEdgeFamily(selectedEdge.from, selectedEdge.to)
    : (focusId ? new Set([focusId, ...getUpstreamNodes(focusId), ...getDownstreamNodes(focusId)]) : null);
  const clearBtn = (document.getElementById('btn-clear-selection') as any);
  if (clearBtn) clearBtn.hidden = !hasExplicitSticky;
  const inspectBtn = (document.getElementById('btn-inspect-selection') as any);
  if (inspectBtn) inspectBtn.hidden = !hasExplicitSticky || !(document.getElementById('sidebar') as any).hidden;
  const railInspectorBtn = (document.getElementById('btn-toggle-inspector-bottom') as any);
  if (railInspectorBtn) railInspectorBtn.classList.toggle('has-selection', hasExplicitSticky);

  const scopedNodes = getScopedNodes();
  (document.getElementById('empty-graph-message') as any).hidden = !(changedNodesOnly && changedNodeIds && !scopedNodes.length && !searchQuery);
  updateFilterState(scopedNodes);
  autoCollapseActive = scopedNodes.length >= LARGE_GRAPH_NODE_COUNT;
  scopedNodes.forEach((n: any) => {
    const name = nodeGroup(n);
    if (name && isCollapsed(name)) {
      const id = graphRepresentative(n);
      representatives.set(n.id, id);
      if (!moduleNodes.has(id)) {
        const group = { id, label: name, type: 'module', role: 'conductor', module: name, members: [] };
        moduleNodes.set(id, group); visibleNodes.push(group);
      }
      moduleNodes.get(id).members.push(n.id);
    } else { representatives.set(n.id, n.id); visibleNodes.push(n); }
  });
  const nodes = visibleNodes;
  const replay = graphStateAtStep();
  const edges: any[] = [], edgeKeys: Map<any, any> = new Map();
  visibleAdjUp.clear();
  visibleAdjDown.clear();
  (reactlogData.edges || []).forEach((e: any) => {
    const from = representatives.get(e.from), to = representatives.get(e.to);
    if (!from || !to || from === to) return;
    const key = JSON.stringify([from, to]);
    const rawKey = JSON.stringify([e.from, e.to]);
    const hasPersistent = replay.persistentActiveEdges.has(rawKey);
    const hasIsolated = replay.isolatedEdges.has(rawKey);
    const inactive = replay.inactiveEdges.has(rawKey);
    const everIsolatedOnly = inactive && Boolean(e.isolated);
    const related = !focusedNodes || (focusedNodes.has(e.from) && focusedNodes.has(e.to));
    if (!edgeKeys.has(key)) {
      const edge = { from, to, hasPersistent, hasIsolated, inactive, everIsolatedOnly, related };
      edges.push(edge); edgeKeys.set(key, edge);
      if (!visibleAdjDown.has(from)) visibleAdjDown.set(from, new Set());
      visibleAdjDown.get(from)!.add(to);
      if (!visibleAdjUp.has(to)) visibleAdjUp.set(to, new Set());
      visibleAdjUp.get(to)!.add(from);
    } else {
      const existing = edgeKeys.get(key);
      if (related) existing.related = true;
      if (hasPersistent) existing.hasPersistent = true;
      if (hasIsolated) existing.hasIsolated = true;
      if (!inactive) existing.inactive = false;
      if (!everIsolatedOnly) existing.everIsolatedOnly = false;
    }
  });

  svg.classList.toggle('is-overview', nodes.length >= LARGE_GRAPH_NODE_COUNT);
  const nodeWidth = 280, nodeHeight = 64;
  const pos: Record<string, any> = {};
  const totalNodesByModule: Map<any, any> = new Map();
  (reactlogData.nodes || []).forEach((n: any) => {
    const mKey = nodeGroup(n);
    totalNodesByModule.set(mKey, (totalNodesByModule.get(mKey) || 0) + 1);
  });

  const autoGroupNames = new Set((reactlogData.nodes || []).map((n: any) => n.group).filter(Boolean));
  const bands: Map<any, any> = new Map();
  const ordered = nodes.slice().sort((a: any, b: any) =>
    ALL_ROLES.indexOf(nodeRoleKey(a)) - ALL_ROLES.indexOf(nodeRoleKey(b))
  );
  ordered.forEach((n: any) => { const key = n.type === 'module' ? '' : nodeGroup(n); if (!bands.has(key)) bands.set(key, []); bands.get(key).push(n); });
  const layout = cachedLayout(
    ordered.map((n: any) => ({ id: n.id, box: n.type === 'module' ? '' : nodeGroup(n) })), edges, { width: nodeWidth, height: nodeHeight }
  );
  // Leave room above and to the left, as the graph has always had.
  layout.positions.forEach((p, id) => { pos[id] = { x: p.x + 50, y: p.y + 78 }; });
  const routes = layout.routes;
  const placedBands = [...bands].map(([name, members]: any) => ({ name, members, rect: layout.boxes.get(name)! }))
    .sort((a: any, b: any) => Number(Boolean(a.name)) - Number(Boolean(b.name)));
  nodes.forEach((n: any) => {
    if (pos[n.id]) {
      pos[n.id].nodeType = n.type;
      pos[n.id].nodeRole = n.role || n.type;
    }
  });
  for (const { name, members, rect: frame } of placedBands) {
    {
      const left = frame.x + 50, right = left + frame.width, bandTop = frame.y + 78 + 28;
      const box = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      const dimmed = focusedNodes && !members.some((n: any) => focusedNodes.has(n.id));
      box.setAttribute('class', String((name ? 'module-box' : 'app-box') + (dimmed ? ' is-dimmed' : '')));
      if (name) {
        box.setAttribute('data-module', String(name));
        box.setAttribute('tabindex', '0');
        box.setAttribute('role', 'region');
        box.setAttribute('aria-label', `Module ${name}`);
        box.onkeydown = (e: any) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); toggleModule(name); } };
      }
      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      const totalModNodes = totalNodesByModule.get(name) || members.length;
      const countText = members.length < totalModNodes
        ? `${members.length}/${totalModNodes} nodes`
        : `${members.length} node${members.length === 1 ? '' : 's'}`;
      rect.setAttribute('x', String(left));
      rect.setAttribute('y', String(bandTop - 28));
      rect.setAttribute('width', String(right - left));
      rect.setAttribute('height', String(frame.height));
      rect.setAttribute('rx', '12');
      rect.setAttribute('fill', String(isLight ? '#e0f2fe66' : '#17314b55'));
      rect.setAttribute('stroke', String(isLight ? '#3b6b91' : '#5b82a6'));
      rect.setAttribute('stroke-dasharray', '5 4');
      box.appendChild(rect);
      svg.appendChild(box);

      if (name) {
        const headerBtn = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        headerBtn.setAttribute('class', 'module-collapse-btn');
        headerBtn.setAttribute('tabindex', '0');
        headerBtn.setAttribute('role', 'button');
        headerBtn.setAttribute('aria-expanded', 'true');
        headerBtn.setAttribute('aria-label', `Collapse module ${name}`);
        headerBtn.appendChild(Object.assign(document.createElementNS('http://www.w3.org/2000/svg', 'title'), { textContent: `Module ${name}. Double-click to filter to it.` }));
        headerBtn.onclick = (e: any) => e.stopPropagation();
        headerBtn.ondblclick = (e: any) => { e.stopPropagation(); filterToModule(name); };
        headerBtn.onkeydown = (e: any) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); toggleModule(name); } };

        const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        label.setAttribute('x', String(left + 14));
        label.setAttribute('y', String(bandTop - 8));
        label.setAttribute('fill', String(isLight ? '#315575' : '#a4c7e7'));
        label.setAttribute('font-size', '12');
        label.innerHTML = (autoGroupNames.has(name) ? 'Module ' : '') + nodeLabelHTML({ label: name, module: name }, true) + escapeHTML(` · ${countText}`);
        headerBtn.appendChild(label);

        box.appendChild(headerBtn);
        const textWidth = (label.getComputedTextLength && label.getComputedTextLength()) || (name.length * 8 + 190);
        const iconX = left + 14 + textWidth + 6;
        const iconY = bandTop - 19;

        // Arrows pointing inward: the only control that closes the module.
        const iconG = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        iconG.setAttribute('class', 'module-toggle-icon');
        iconG.setAttribute('transform', `translate(${iconX - 2}, ${iconY - 4})`);
        iconG.innerHTML = '<rect width="24" height="24" rx="5"/><path d="M6.5 10.5h4v-4M6.5 6.5l4 4M17.5 13.5h-4v4M17.5 17.5l-4-4"/>'
          + `<title>Collapse ${escapeHTML(name)}</title>`;
        iconG.onclick = (e: any) => { e.stopPropagation(); toggleModule(name); };
        iconG.ondblclick = (e: any) => e.stopPropagation();
        headerBtn.appendChild(iconG);

        const hitRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        hitRect.setAttribute('x', String(left + 8));
        hitRect.setAttribute('y', String(bandTop - 24));
        hitRect.setAttribute('width', String(textWidth + 30));
        hitRect.setAttribute('height', String(22));
        hitRect.setAttribute('fill', 'transparent');
        hitRect.setAttribute('class', 'module-header-hit');
        headerBtn.insertBefore(hitRect, label);
      } else {
        const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        label.setAttribute('x', String(left + 14));
        label.setAttribute('y', String(bandTop - 8));
        label.setAttribute('fill', String(isLight ? '#315575' : '#a4c7e7'));
        label.setAttribute('font-size', '12');
        label.textContent = escapeHTML(`App · ${countText}`);
        box.appendChild(label);
      }
    }
  }

  const events = reactlogData.events || reactlogData.log || [];
  const activeEvent = events[currentStep] || {};
  const activeNodeId = activeEvent.node_id || activeEvent.id;

  const curWave = allBursts.slice().reverse().find((w: any) => currentStep >= w.startStep) || allBursts[0];
  const executedInBurst: Set<any> = new Set();
  if (curWave) {
    curWave.inputs.forEach((i: any) => executedInBurst.add(i.nodeId));
    curWave.calcs.forEach((c: any) => executedInBurst.add(c.nodeId));
    curWave.outputs.forEach((o: any) => executedInBurst.add(o.nodeId));
  }

  const offsetEdgeRoute = (route: Point[], dy: number): Point[] => {
    if (route.length <= 2) {
      const a = route[0]!, b = route[route.length - 1]!;
      return [a, { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 + dy }, b];
    }
    return route.map((pt, idx) => (idx === 0 || idx === route.length - 1 ? pt : { x: pt.x, y: pt.y + dy }));
  };

  edges.forEach((e: any) => {
    const p1 = pos[e.from];
    const p2 = pos[e.to];
    if (!p1 || !p2) return;
    const fromMatch = representatives.get(activeEvent.edge_from || activeEvent.dependsOn);
    const toMatch = representatives.get(activeEvent.edge_to || activeEvent.node_id || activeEvent.id);
    const isInvalidatedEdge = (activeEvent.action === 'invalidate' || activeEvent.action === 'invalidateStart' || activeEvent.semantic_state === 'invalidated') &&
      ((activeEvent.invalidated_node_ids && activeEvent.invalidated_node_ids.includes(e.to)) || activeEvent.node_id === e.to);
    const isDependsOn = activeEvent.event === 'dependsOn' || activeEvent.action === 'dependsOn';
    const isEdgeMatch = !e.inactive && ((fromMatch && toMatch)
      ? (fromMatch === e.from && toMatch === e.to)
      : (isInvalidatedEdge || (activeEvent.node_id === e.to && (isDependsOn || activeEvent.event === 'propagate'))));
    const baseRoute: Point[] = routes.get(edgeKey(e.from, e.to)) || [p1, p2];
    const isConnected = (focusId || selectedEdge) && e.related;
    const isStickyEdge = Boolean(hasExplicitSticky && e.related);
    const isSelectedEdge = Boolean(selectedEdge && selectedEdge.from === e.from && selectedEdge.to === e.to);
    const fromLabel = nodeDisplayName(e.from);
    const toLabel = nodeDisplayName(e.to);

    const drawEdge = (route: Point[], isolated: boolean, inactive: boolean, isActive: boolean) => {
      const d = String(edgePath(route));
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', d);
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke-linecap', 'butt');
      path.setAttribute('stroke-linejoin', 'round');
      path.setAttribute('data-from', String(e.from));
      path.setAttribute('data-to', String(e.to));
      path.setAttribute('data-active', String(isActive ? 'true' : 'false'));
      path.setAttribute(
        'class',
        'graph-edge' +
        (isolated ? ' is-isolated' : '') +
        (inactive ? ' is-inactive' : '') +
        (isConnected ? ' is-connected' : '') +
        (isStickyEdge ? ' is-sticky-connected' : '') +
        (isSelectedEdge ? ' is-selected' : '') +
        (!e.related ? ' is-dimmed' : '')
      );
      const edgeTitle = document.createElementNS('http://www.w3.org/2000/svg', 'title');
      if (isolated) {
        path.setAttribute('stroke-dasharray', '5 4');
        path.setAttribute('data-isolated', 'true');
        edgeTitle.textContent = `Isolated read (reactive.isolate) from ${fromLabel} to ${toLabel}`;
      } else {
        edgeTitle.textContent = `${fromLabel} → ${toLabel}`;
      }
      path.appendChild(edgeTitle);
      path.setAttribute('marker-end', String(isActive ? 'url(#arrow-active)' : (isolated ? 'url(#arrow-isolated)' : 'url(#arrow)')));
      svg.appendChild(path);

      const hitPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      hitPath.setAttribute('d', d);
      hitPath.setAttribute('class', 'graph-edge-hit');
      hitPath.setAttribute('data-from', String(e.from));
      hitPath.setAttribute('data-to', String(e.to));
      const onEnterEdge = () => scheduleHoverHighlight({ kind: 'edge', from: e.from, to: e.to });
      const onLeaveEdge = () => clearHoverHighlight();
      const onClickEdge = (evt: MouseEvent) => {
        evt.stopPropagation();
        if (evt.detail >= 2) return;
        selectEdge(e.from, e.to);
      };
      const onDblClickEdge = (evt: MouseEvent) => {
        evt.stopPropagation();
        filterLineageForEdge(e.from, e.to);
        openSecondaryTimelineForFlush();
      };
      for (const targetEl of [path, hitPath]) {
        targetEl.onmouseenter = onEnterEdge;
        targetEl.onmouseleave = onLeaveEdge;
        targetEl.onclick = onClickEdge;
        targetEl.ondblclick = onDblClickEdge;
      }
      svg.appendChild(hitPath);
    };

    if (e.hasPersistent && e.hasIsolated) {
      const activeIsolated = isEdgeMatch && isDependsOn && Boolean(activeEvent.isolate);
      drawEdge(baseRoute, false, false, isEdgeMatch && !activeIsolated);
      drawEdge(offsetEdgeRoute(baseRoute, 12), true, false, activeIsolated);
    } else if (e.hasIsolated) {
      drawEdge(baseRoute, true, false, isEdgeMatch);
    } else if (e.hasPersistent) {
      drawEdge(baseRoute, false, false, isEdgeMatch);
    } else {
      drawEdge(baseRoute, e.everIsolatedOnly, true, false);
    }
  });

  const execCounts = getNodeExecutionCounts();
  nodes.forEach((n: any) => {
    const p = pos[n.id] || { x: 200, y: 200 };
    const isActive = activeNodeId === n.id || (n.members || []).includes(activeNodeId);
    const isSelected = selectedNodeId === n.id || (n.members || []).includes(selectedNodeId);
    const isInFocusTree = Boolean(focusedNodes && (n.members || [n.id]).some((id: any) => focusedNodes.has(id)));
    const isConnected = Boolean((focusId || selectedEdge) && isInFocusTree && !isSelected);
    const isStickyNode = Boolean(hasExplicitSticky && isInFocusTree);
    const isSearchMatch = Boolean(searchMatchedNodeIds.has(n.id) || (n.members || []).some((id: string) => searchMatchedNodeIds.has(id)));
    const isHighlighted = Boolean(autoNodeId) && (n.members || [n.id]).includes(autoNodeId);
    const isExecuted = (n.members || []).some((id: any) => executedInBurst.has(id)) || executedInBurst.has(n.id) || (n.id.startsWith('input:') && executedInBurst.has(n.id.replace('input:', '')));
    const isInvalidated = (activeEvent.action === 'invalidate' || activeEvent.action === 'invalidateStart' || activeEvent.semantic_state === 'invalidated') &&
      ((activeEvent.invalidated_node_ids && activeEvent.invalidated_node_ids.includes(n.id)) || activeNodeId === n.id);
    const kind = nodeKind(n);
    const isDimmed = Boolean(focusedNodes && !isInFocusTree);
    const isClientData = isClientDataNode(n);

    const definedAt = nodeDefinitionSteps.get(n.id);
    const isGhost = definedAt !== undefined && currentStep < definedAt;
    const state = isGhost ? 'ghost' : (replay.states.get(n.id) || 'ready');
    const isIsolatedNode = !isGhost && (n.members ? n.members.some((id: string) => replay.isolatedNodes.has(id)) : replay.isolatedNodes.has(n.id));
    const cancelInfo = state === 'cancelled' ? replay.cancelledInfo.get(n.id) : undefined;
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'graph-node' + (isSelected ? ' is-selected' : '') + (isConnected ? ' is-connected' : '') + (isStickyNode ? ' is-sticky-connected' : '') + (isSearchMatch ? ' is-search-match' : '') + (isHighlighted ? ' is-highlighted' : '') + (isActive ? ' is-active' : '') + (isExecuted ? ' is-executed' : '') + (isDimmed ? ' is-dimmed' : '') + (isInvalidated ? ' is-invalidated' : '') + (isIsolatedNode ? ' is-isolated' : '') + (isClientData ? ' is-clientdata' : ''));
    g.setAttribute('data-id', String(n.id));
    g.setAttribute('data-role', String(n.role));
    g.setAttribute('data-state', String(state));
    if (isIsolatedNode) g.setAttribute('data-isolated', 'true');
    if (state === 'cancelled') g.setAttribute('data-cancel-kind', cancelInfo?.origin === false ? 'propagated' : 'origin');
    g.setAttribute('aria-pressed', String(isSelected));
    g.style.setProperty('--node-selection-stroke', isLight ? '#0f172a' : '#ffffff');
    g.setAttribute('data-active', String(isActive ? 'true' : 'false'));
    g.setAttribute('tabindex', '0');
    g.setAttribute('role', 'button');
    const stateAria = state === 'cancelled' ? 'early return' : state;
    g.setAttribute('aria-label', `${kind.label} ${nodeDisplayName(n)}${isGhost ? '' : ', ' + stateAria}${isIsolatedNode ? ', isolated' : ''}, line ${n.line || 'unknown'}`);

    g.onclick = (e: any) => {
      e.stopPropagation();
      if (e.detail >= 2 || n.type === 'module') return;
      selectNode(n.id);
    };
    g.ondblclick = (e: any) => {
      e.stopPropagation();
      if (n.type === 'module') {
        filterToModule(n.module);
      } else {
        filterLineageForNode(n.id);
        openSecondaryTimelineForFlush();
      }
    };
    g.onkeydown = (e: any) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault(); e.stopPropagation();
        if (n.type === 'module') toggleModule(n.module); else selectNode(n.id);
        document.querySelectorAll('.graph-node').forEach((el: any) => { if (el.dataset.id === n.id) el.focus(); });
      }
    };
    if (n.type === 'module') {
      g.setAttribute('aria-expanded', 'false');
      g.setAttribute('aria-label', `Expand module ${n.module}`);
    }
    g.onmouseenter = () => scheduleHoverHighlight({ kind: 'node', id: n.id });
    g.onmouseleave = () => clearHoverHighlight();

    const role = n.role || n.type;
    const cardPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    cardPath.setAttribute('d', String(getNodeShapePath(n, p, nodeWidth, nodeHeight)));

    const fillCol = reactiveStateColors[state];
    const defaultStroke = state === 'frozen'
      ? (isLight ? '#073859' : '#7dd3fc')
      : (isLight ? '#475569' : '#1e293b');
    const strokeCol = isSelected ? (isLight ? '#0f172a' : '#ffffff') : defaultStroke;
    const strokeW = isSelected ? '3' : '1.5';
    const filterVal = isSelected ? (isLight ? 'drop-shadow(0 0 8px rgba(2,132,199,0.35))' : 'drop-shadow(0 0 10px rgba(99,179,255,0.4))') : 'url(#card-shadow)';

    cardPath.setAttribute('fill', String(fillCol));
    cardPath.setAttribute('stroke', String(strokeCol));
    cardPath.setAttribute('stroke-width', String(strokeW));
    cardPath.setAttribute('stroke-linejoin', 'round');
    cardPath.setAttribute('stroke-linecap', 'round');
    cardPath.setAttribute('filter', String(filterVal));
    cardPath.setAttribute('class', 'node-card');
    g.appendChild(cardPath);

    const focusRing = cardPath.cloneNode(false) as any;
    focusRing.setAttribute('class', 'node-focus-ring');
    focusRing.setAttribute('fill', 'none');
    focusRing.removeAttribute('filter');
    focusRing.setAttribute('aria-hidden', 'true');
    g.appendChild(focusRing);

    const textX = p.x - (nodeWidth / 2) + ((role === 'source' || n.type === 'input' || n.type === 'module') ? 22 : 36);

    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', String(textX));
    text.setAttribute('y', String(p.y - 4));
    text.setAttribute('fill', String(state === 'frozen' ? '#ffffff' : '#0f172a'));
    text.setAttribute('font-family', 'var(--mono)');
    text.setAttribute('font-size', '14px');
    text.setAttribute('font-weight', '700');
    text.innerHTML = graphNodeLabel(n);
    const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
    const liveVal = !isGhost && (role === 'source' || n.type === 'input') ? replay.values.get(n.id) : undefined;
    const stateLabel = state === 'cancelled'
      ? (cancelInfo?.origin === false ? 'early return (upstream)' : 'early return')
      : state;
    const cancelDetail = cancelInfo
      ? (cancelInfo.origin ? ` · ${cancelInfo.reason || 'req(FALSE)'}` : ` · from ${nodeDisplayName(cancelInfo.cause || 'upstream')}`)
      : '';
    title.textContent = `${nodeDisplayName(n)}${isGhost ? '' : ' · ' + stateLabel}${cancelDetail}${isIsolatedNode ? ' · isolated' : ''}${n.line ? ' · line ' + n.line : ''}${liveVal ? ' · ' + liveVal : ''}`;
    const duration = replay.calculationTimes.get(n.id);
    const showDuration = duration !== undefined && document.documentElement.dataset.calculationTime !== 'false';
    const timing = showDuration ? ` · ${formatDuration(duration)}` : '';
    title.textContent += timing;
    g.appendChild(title);
    g.appendChild(text);

    const subText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    subText.setAttribute('x', String(textX));
    subText.setAttribute('y', String(p.y + 14));
    subText.setAttribute('fill', String(state === 'frozen' ? '#e2e8f0' : '#1e293b'));
    subText.setAttribute('font-size', '12px');
    const totalModNodes = n.module ? (totalNodesByModule.get(n.module) || n.members.length) : (n.members ? n.members.length : 0);
    const modCountText = n.members && n.members.length < totalModNodes
      ? `${n.members.length}/${totalModNodes} nodes`
      : `${n.members ? n.members.length : 0} node${n.members && n.members.length === 1 ? '' : 's'}`;
    const shortVal = liveVal ? ` · ${liveVal.length > 22 ? liveVal.slice(0, 21) + '…' : liveVal}` : '';
    const isolatedTag = isIsolatedNode ? ' · isolated' : '';
    const stateText = isGhost ? '' : ` · ${stateLabel}${isolatedTag}${timing}${shortVal}`;
    subText.textContent = n.type === 'module' ? modCountText : kind.label + stateText;
    g.appendChild(subText);
    if (n.type === 'module') {
      title.textContent = `Module ${n.module}. Double-click to filter to it.`;
      // Arrows pointing outward: the only control that opens the module.
      const expand = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      expand.setAttribute('class', 'module-toggle-icon');
      expand.setAttribute('transform', `translate(${p.x + nodeWidth / 2 - 28}, ${p.y - nodeHeight / 2 + 4})`);
      expand.innerHTML = '<rect width="24" height="24" rx="5"/><path d="M13.5 6.5h4v4M17.5 6.5 13 11M10.5 17.5h-4v-4M6.5 17.5 11 13"/>'
        + `<title>Expand ${escapeHTML(n.module)}</title>`;
      expand.onclick = (e: any) => { e.stopPropagation(); toggleModule(n.module); };
      expand.ondblclick = (e: any) => e.stopPropagation();
      g.appendChild(expand);
    }

    const execCount = execCounts.get(n.id) || 0;
    if (execCount > 1) {
      const badgeG = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      badgeG.setAttribute('class', 'node-exec-badge');
      const badgeWidth = 34;
      const badgeHeight = 18;
      const hasRightChevron = (role === 'source' || n.type === 'input' || role === 'conductor' || n.type === 'calc');
      const badgeX = p.x + (nodeWidth / 2) - badgeWidth - (hasRightChevron ? 28 : 10);
      const badgeY = p.y - (nodeHeight / 2) - 9;

      const badgeRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      badgeRect.setAttribute('x', String(badgeX));
      badgeRect.setAttribute('y', String(badgeY));
      badgeRect.setAttribute('width', String(badgeWidth));
      badgeRect.setAttribute('height', String(badgeHeight));
      badgeRect.setAttribute('rx', '9');
      badgeRect.setAttribute('fill', String(isLight ? '#f1f5f9' : '#1e293b'));
      badgeRect.setAttribute('stroke', String(isLight ? '#cbd5e1' : '#475569'));
      badgeRect.setAttribute('stroke-width', '1.2');
      badgeRect.setAttribute('filter', 'drop-shadow(0 2px 4px rgba(0,0,0,0.18))');
      badgeG.appendChild(badgeRect);

      const badgeText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      badgeText.setAttribute('x', String(badgeX + (badgeWidth / 2)));
      badgeText.setAttribute('y', String(badgeY + 12));
      badgeText.setAttribute('text-anchor', 'middle');
      badgeText.setAttribute('fill', String(isLight ? '#475569' : '#94a3b8'));
      badgeText.setAttribute('font-size', '10px');
      badgeText.setAttribute('font-weight', '700');
      badgeText.textContent = `${execCount}×`;
      badgeG.appendChild(badgeText);

      const badgeTitle = document.createElementNS('http://www.w3.org/2000/svg', 'title');
      badgeTitle.textContent = `Executed ${execCount} times during session`;
      badgeG.appendChild(badgeTitle);

      g.appendChild(badgeG);
    }

    svg.appendChild(g);
  });
  updateActiveCallout();
}

function collectVisibleFamily(startId: string): Set<string> {
  const family = new Set<string>([startId]);
  for (const adj of [visibleAdjUp, visibleAdjDown]) {
    const queue = [startId];
    const seen = new Set<string>([startId]);
    for (let i = 0; i < queue.length; i++) {
      const neighbors = adj.get(queue[i]!);
      if (!neighbors) continue;
      for (const next of neighbors) {
        if (!seen.has(next)) {
          seen.add(next);
          family.add(next);
          queue.push(next);
        }
      }
    }
  }
  return family;
}

function applyHoverHighlight(target: { kind: 'node'; id: string } | { kind: 'edge'; from: string; to: string } | null) {
  cancelAnimationFrame(hoverHighlightFrame);
  activeHoverTarget = target;
  hoverHighlightFrame = requestAnimationFrame(() => {
    const graph = document.getElementById('graph-content');
    if (!graph) return;
    graph.querySelectorAll('.is-hover-connected').forEach(el => el.classList.remove('is-hover-connected'));
    graph.querySelectorAll('.is-hovered-target').forEach(el => el.classList.remove('is-hovered-target'));
    if (target !== null) {
      const family = target.kind === 'node'
        ? collectVisibleFamily(target.id)
        : collectVisibleEdgeFamily(target.from, target.to);
      graph.querySelectorAll<HTMLElement>('.graph-node').forEach(node => {
        if (node.dataset.id && family.has(node.dataset.id)) {
          node.classList.add('is-hover-connected');
          if (target.kind === 'node' && node.dataset.id === target.id) {
            node.classList.add('is-hovered-target');
          }
        }
      });
      graph.querySelectorAll<HTMLElement>('.graph-edge').forEach(edge => {
        if (edge.dataset.from && edge.dataset.to && family.has(edge.dataset.from) && family.has(edge.dataset.to)) {
          edge.classList.add('is-hover-connected');
          if (target.kind === 'edge' && edge.dataset.from === target.from && edge.dataset.to === target.to) {
            edge.classList.add('is-hovered-target');
          }
        }
      });
    }
    graph.classList.toggle('has-hover-highlight', target !== null);
    if (target === null) {
      showNodeCallout(focusedNodeId || null);
    } else if (target.kind === 'edge') {
      showNodeCallout(null);
    }
  });
}

function scheduleHoverHighlight(target: { kind: 'node'; id: string } | { kind: 'edge'; from: string; to: string }) {
  applyHoverHighlight(target);
  if (hoverDebounceTimer) {
    clearTimeout(hoverDebounceTimer);
    hoverDebounceTimer = null;
  }
  if (target.kind === 'node') {
    hoverDebounceTimer = setTimeout(() => {
      hoverDebounceTimer = null;
      if (activeHoverTarget?.kind === 'node' && activeHoverTarget.id === target.id) {
        showNodeCallout(target.id);
      }
    }, HOVER_DEBOUNCE_MS);
  } else {
    showNodeCallout(null);
  }
}

function clearHoverHighlight() {
  if (hoverDebounceTimer) {
    clearTimeout(hoverDebounceTimer);
    hoverDebounceTimer = null;
  }
  if (activeHoverTarget !== null) {
    applyHoverHighlight(null);
  }
}

function highlightDependencies(nodeId: string | null) {
  if (nodeId === null) {
    clearHoverHighlight();
  } else {
    scheduleHoverHighlight({ kind: 'node', id: nodeId });
  }
}

function resetHighlight() {
  highlightDependencies(null);
}

function seekTo(step: any, fromVideo = false, mediaTime: any = null) {
  const events = reactlogData.events || reactlogData.log || [];
  currentStep = Math.max(0, Math.min(step, events.length - 1));
  (document.getElementById('scrubber-range') as any).value = currentStep;
  (document.getElementById('step-display') as any).textContent = `Step ${currentStep} / ${Math.max(0, events.length - 1)}`;

  document.querySelectorAll('.event-item').forEach((item: any) => {
    const stepNum = Number(item.getAttribute('data-step'));
    const isCur = stepNum === currentStep;
    item.classList.toggle('is-current', isCur);
    if (isCur) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      item.scrollIntoView({ block: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  });

  const ev = events[currentStep];
  const evNodeId = ev && (ev.node_id || ev.id);
  if (!focusedNodeId && !selectedEdge && !focusedEdge && evNodeId) {
    const lineageSet = getActiveLineageSet();
    if (!lineageSet || lineageSet.has(evNodeId)) {
      selectedNodeId = evNodeId;
    }
  }
  renderInspector();
  renderGraph();
  updateSourceHighlight();
  updateActionToast();
  updateFlushUI();
  renderRawJsonPanel();

  const evTime = ev && (ev.time_sec !== undefined ? ev.time_sec : ev.time);
  const curSec = fromVideo && mediaTime !== null
    ? mediaTime
    : (evTime !== undefined ? evTime : 0);
  updateTraceTimelineScrubber(curSec);

  if (!fromVideo) {
    const video = (document.getElementById('session-video') as any);
    if (video && evTime !== undefined && !isNaN(evTime)) {
      try {
        graphSeekTime = Math.max(0, evTime);
        video.currentTime = graphSeekTime;
      } catch { /* ignore storage errors */ }
    }
  }
}

function updateActionToast() {
  const events = reactlogData.events || reactlogData.log || [];
  const ev = events[currentStep];
  const toast = (document.getElementById('live-action-toast') as any);
  if (!toast) return;

  const act = ev ? (ev.action || ev.event || '') : '';
  if (ev && (ev.phase === 'interaction' || !['define', 'analysisInit', 'createContext', 'sessionInit'].includes(act)) && (act === 'inputChange' || act === 'userClick' || act === 'userAction' || act === 'outputUpdated' || act === 'valueChange')) {
    const evTime = ev.time_sec !== undefined ? ev.time_sec : ev.time;
    const timeStr = evTime !== undefined ? `[${formatTime(evTime)}] ` : '';
    toast.innerHTML = `${ICONS.video} ${escapeHTML(timeStr)}${escapeHTML(formatEventDetails(ev) || act)}`;
    toast.hidden = false;
  } else {
    toast.hidden = true;
  }
}

let disconnectVideo: (() => void) | undefined;

function setupVideoSync() {
  const video = (document.getElementById('session-video') as any);
  if (!video) return;

  const speedSelect = document.querySelector<HTMLSelectElement>('#video-speed-select')!;
  document.getElementById('video-speed-setting')!.hidden = false;
  speedSelect.onchange = () => {
    video.playbackRate = Number(speedSelect.value);
  };

  const btn = (document.getElementById('btn-play') as any);
  const syncStatus = (document.getElementById('video-sync-status') as any);

  const updatePlayButton = (playing: any) => {
    if (!btn) return;
    btn.textContent = playing ? '❚❚ Pause' : '▶ Play';
    btn.setAttribute('aria-label', String(playing ? 'Pause recording' : 'Play recording'));
    btn.title = playing ? 'Pause recording' : 'Play recording';
  };

  const updateSyncStatus = (message: any) => {
    if (syncStatus) syncStatus.textContent = `● ${message}`;
  };

  const syncGraphToTime = (curSec: any) => {
    // Paused graph stepping must keep the exact event when timestamps coincide.
    if (video.paused && graphSeekTime !== null && Math.abs(curSec - graphSeekTime) < 0.05) return;
    graphSeekTime = null;
    syncGraphToPlaybackTime(curSec);
  };

  const stopFrameSync = () => {
    if (videoFrameRequest === null) return;
    if (videoFrameRequestKind === 'video' && typeof video.cancelVideoFrameCallback === 'function') {
      video.cancelVideoFrameCallback(videoFrameRequest);
    } else if (videoFrameRequestKind === 'animation') {
      cancelAnimationFrame(videoFrameRequest);
    }
    videoFrameRequest = null;
    videoFrameRequestKind = null;
  };

  const syncVideoFrame = (_now: any, metadata: any) => {
    videoFrameRequest = null;
    videoFrameRequestKind = null;
    if (video.paused || video.ended) return;
    const mediaTime = metadata && Number.isFinite(metadata.mediaTime)
      ? metadata.mediaTime
      : video.currentTime;
    syncGraphToTime(mediaTime);
    requestNextFrame();
  };

  const requestNextFrame = () => {
    if (videoFrameRequest !== null || video.paused || video.ended) return;
    if (typeof video.requestVideoFrameCallback === 'function') {
      videoFrameRequestKind = 'video';
      videoFrameRequest = video.requestVideoFrameCallback(syncVideoFrame);
    } else {
      videoFrameRequestKind = 'animation';
      videoFrameRequest = requestAnimationFrame((now: any) => syncVideoFrame(now, null));
    }
  };

  const listeners = new AbortController();
  const { signal } = listeners;
  disconnectVideo = () => {
    listeners.abort();
    stopFrameSync();
    speedSelect.onchange = null;
    disconnectVideo = undefined;
  };

  video.addEventListener('loadedmetadata', () => {
    updateSyncStatus(`Paused at ${formatTime(video.currentTime)}`);
    if (video.duration && !isNaN(video.duration)) {
      maxSessionDuration = Math.max(maxSessionDuration, video.duration);
      const totalDisplay = (document.getElementById('trace-total-time') as any);
      if (totalDisplay) totalDisplay.textContent = formatTime(maxSessionDuration);
      initTraceTimeline();
    }
  }, { signal });

  video.addEventListener('play', () => {
    if (playTimer) {
      clearInterval(playTimer);
      playTimer = null;
    }
    realtimePlayLastTick = null;
    graphSeekTime = null;
    isPlaying = true;
    updatePlayButton(true);
    updateSyncStatus('Following recording');
    requestNextFrame();
  }, { signal });

  video.addEventListener('pause', () => {
    isPlaying = false;
    stopFrameSync();
    updatePlayButton(false);
    updateSyncStatus(`Paused at ${formatTime(video.currentTime)}`);
  }, { signal });

  video.addEventListener('ended', () => {
    isPlaying = false;
    stopFrameSync();
    updatePlayButton(false);
    updateSyncStatus('Recording complete');
  }, { signal });

  video.addEventListener('timeupdate', () => syncGraphToTime(video.currentTime), { signal });
  video.addEventListener('seeked', () => {
    syncGraphToTime(video.currentTime);
    if (video.paused && !video.ended) updateSyncStatus(`Paused at ${formatTime(video.currentTime)}`);
  }, { signal });
}

function updateSourceHighlight() {
  const events = reactlogData.events || reactlogData.log || [];
  const ev = events[currentStep];
  const isMark = ['mark', 'userMark'].includes(ev?.action || ev?.event || '');
  const isError = isErrorEvent(ev);
  const eventNode = nodeIndex.get(ev?.node_id || ev?.reactId || ev?.id);
  const selected = nodeIndex.get(selectedNodeId);
  const target = (isMark || isError) && ev?.line ? ev : (isError ? eventNode : (selected?.line ? selected : eventNode));
  const panel = (document.getElementById('source-panel') as any);
  panel.querySelector('.source-line.is-active')?.classList.remove('is-active', 'is-mark', 'is-error');
  if (!Number.isInteger(target?.line)) return;
  if (target.source_file && target.source_file !== displayedSourceFile) {
    showSourceFile(target.source_file);
    if (target.source_file !== displayedSourceFile) return;
  }
  const line = panel.querySelector(`.source-line[data-line="${target.line}"]`);
  if (!line) return;
  line.classList.add('is-active');
  if (isMark && target === ev) line.classList.add('is-mark');
  if (isError) line.classList.add('is-error');
  if (!panel.hidden) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    line.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
  }
}

function togglePlay() {
  const video = (document.getElementById('session-video') as any);
  if (video && playbackSpeed === 'realtime') {
    if (playTimer) {
      clearInterval(playTimer);
      playTimer = null;
    }
    realtimePlayLastTick = null;
    if (video.paused) {
      const atVideoEnd = video.ended || (
        Number.isFinite(video.duration)
        && video.duration > 0
        && video.currentTime >= video.duration - 0.05
      );
      if (atVideoEnd) {
        video.currentTime = 0;
        seekTo(0, true);
      }
      video.play().catch(() => undefined);
    } else {
      video.pause();
    }
    return;
  }

  if (video && !video.paused) {
    video.pause();
  }

  const events = reactlogData.events || reactlogData.log || [];
  isPlaying = !isPlaying;
  const btn = (document.getElementById('btn-play') as any);
  if (btn) {
    btn.textContent = isPlaying ? '❚❚ Pause' : '▶ Play';
    btn.setAttribute('aria-label', String(isPlaying ? 'Pause timeline' : 'Play timeline'));
  }

  if (playTimer) {
    clearInterval(playTimer);
    playTimer = null;
  }
  realtimePlayLastTick = null;

  if (isPlaying) {
    if (playbackSpeed === 'realtime') {
      if (currentTimelineTime >= maxSessionDuration - 0.01 || currentStep >= events.length - 1) {
        currentTimelineTime = 0;
        seekTo(0, true, 0);
      }
      realtimePlayLastTick = performance.now();
      playTimer = setInterval(() => {
        const now = performance.now();
        const dt = Math.max(0, (now - (realtimePlayLastTick || now)) / 1000);
        realtimePlayLastTick = now;
        const nextSec = Math.min(maxSessionDuration, currentTimelineTime + dt);
        syncGraphToPlaybackTime(nextSec);
        if (nextSec >= maxSessionDuration) {
          togglePlay();
        }
      }, 50);
    } else {
      const last = events.length - 1;
      let fromStart = findVisibleStep(currentStep + 1, last, 1) === null;
      playTimer = setInterval(() => {
        const step = findVisibleStep(fromStart ? 0 : currentStep + 1, last, 1);
        fromStart = false;
        if (step === null) togglePlay();
        else seekTo(step);
      }, PLAY_STEP_MS);
    }
  }
}

function findVisibleStep(start: number, end: number, direction: 1 | -1): number | null {
  const events = replayTrace.log;
  const scopeByActivity = (currentViewMode === 'flush' && !focusedNodeId) || selectedStageFilter;
  let lastScope: number | undefined;
  let representatives = new Map<string, string>();

  function hasVisibleActivity(step: number) {
    const event = events[step]!;
    if (event.action === 'userMark' || event.action === 'mark') return true;
    if (!event.reactId && !event.invalidated_node_ids?.length) return false;
    if (
      hiddenIsolateRemoveSteps.has(step) ||
      event.action === 'isolateInvalidateStart' ||
      event.action === 'isolateInvalidateEnd' ||
      event.action === 'invalidateEnd' ||
      event.action === 'define' ||
      event.action === 'createContext' ||
      event.action === 'asyncStart' ||
      event.action === 'asyncStop'
    ) {
      return false;
    }

    // Current-activity and stage filters are evaluated at the destination step.
    const scope = scopeByActivity ? getCurrentFlushIndex(step) : 0;
    if (scope !== lastScope) {
      representatives = new Map(getScopedNodes(step).map((node: ReactlogNode) => [node.id, graphRepresentative(node)]));
      lastScope = scope;
    }
    const target = event.reactId ? representatives.get(event.reactId) : undefined;
    if (event.action === 'dependsOn' || event.action === 'dependsOnRemove') {
      const source = event.depOnReactId ? representatives.get(event.depOnReactId) : undefined;
      return Boolean(source && target && source !== target);
    }
    return Boolean(target || event.invalidated_node_ids?.some(id => representatives.has(id)));
  }

  function idleAt(step: number) {
    const event = events[step];
    return event !== undefined && isIdleEvent(event);
  }

  for (let step = start; step >= 0 && step < events.length && direction * (end - step) >= 0; step += direction) {
    if (!idleAt(step)) {
      if (hasVisibleActivity(step)) return step;
      continue;
    }
    if (idleAt(step - 1) && idleAt(step + 1)) continue;

    // Keep either end of an idle run only when the last node activity was visible.
    let preceding = step - 1;
    while (idleAt(preceding)) preceding--;
    for (; preceding >= 0 && !idleAt(preceding); preceding--) {
      const event = events[preceding]!;
      if (event.reactId || event.invalidated_node_ids?.length) {
        if (hasVisibleActivity(preceding)) return step;
        break;
      }
    }
  }
  return null;
}

function syncGraphToPlaybackTime(seconds: number) {
  const events = reactlogData.events || reactlogData.log || [];
  let last = events.length - 1;
  while (last >= 0) {
    const event = events[last]!;
    if ((event.time_sec ?? event.time ?? 0) <= seconds) break;
    last--;
  }
  const step = findVisibleStep(last, 0, -1);
  if (step !== null && step !== currentStep) seekTo(step, true, seconds);
  else updateTraceTimelineScrubber(seconds);
}

function stepForward() {
  const step = findVisibleStep(currentStep + 1, replayTrace.log.length - 1, 1);
  if (step !== null) seekTo(step);
}

function stepBack() {
  const step = findVisibleStep(currentStep - 1, 0, -1);
  if (step !== null) seekTo(step);
}

function resetTimeline() { seekTo(0); }

function nodeSearchScore(node: any, query: any) {
  const qStr = String(query || '');
  const qLower = qStr.toLowerCase();
  const moduleOnly = qLower.startsWith('module:');
  if (moduleOnly) {
    const needle = qLower.slice(7).trim();
    const module = String(nodeGroup(node) || '__root__').toLowerCase();
    // A full module name selects that module alone, not others that contain it.
    if (moduleNames.has(needle)) return module === needle ? 0 : Infinity;
    return !needle || module.includes(needle) ? 0 : Infinity;
  }
  const idOnly = qLower.startsWith('id:');
  const needle = (idOnly ? qLower.slice(3) : qLower).trim();
  if (!needle) return 0;
  if (idOnly) {
    const nid = String(node.id || '').toLowerCase();
    const nlabel = String(node.label || '').toLowerCase();
    const nname = String(node.name || '').toLowerCase();
    if (nid === needle || nid.endsWith(':' + needle) || nlabel === needle || nname === needle) return 0;
    if (nid.includes(needle) || nlabel.includes(needle) || nname.includes(needle)) return 1;
    return Infinity;
  }
  const parsed = parseSearchRegex(qStr);
  if (parsed.isRegexQuery) {
    if (!parsed.regex) return Infinity;
    const fields = [node.id, node.label, node.name, node.module, node.group, node.type, node.role];
    for (let i = 0; i < fields.length; i++) {
      const str = String(fields[i] || '');
      if (parsed.regex.test(str)) return i < 3 ? 0.5 : 1.5;
    }
    return Infinity;
  }
  const fields = [node.id, node.label, node.name, node.type, node.role, node.module, node.group];
  let best = Infinity;
  fields.forEach((field: any) => {
    const value = String(field || '').toLowerCase();
    if (value === needle) best = Math.min(best, 0);
    else if (value.includes(needle)) best = Math.min(best, 1 + value.indexOf(needle) / Math.max(1, value.length));
    else {
      let pos = 0;
      for (const char of value) if (char === needle[pos]) pos++;
      if (pos === needle.length) best = Math.min(best, 3 + value.length / 1000);
    }
  });
  return best;
}

function closeSearchChoices() {
  (document.getElementById('search-results') as any).hidden = true;
  (document.getElementById('search-input') as any).setAttribute('aria-expanded', 'false');
  (document.querySelector('.search-toggle') as any).setAttribute('aria-expanded', 'false');
}

function toggleSearchChoices() {
  if (!(document.getElementById('search-results') as any).hidden) closeSearchChoices();
  else { handleSearch((document.getElementById('search-input') as any).value, false); (document.getElementById('search-input') as any).focus(); }
}

function clearSearchFilter() {
  selectedSearchNodeId = null;
  focusedNodeId = null;
  selectedNodeId = null;
  selectedEdge = null;
  focusedEdge = null;
  selectedEdge = null;
  focusedEdge = null;
  searchQuery = '';
  searchRawQuery = '';
  searchMatchedNodeIds.clear();
  (document.getElementById('search-input') as any).value = '';
  syncSearchClearButton();
  closeSearchChoices();
  refreshExploration();
  renderInspector();
  updateSourceHighlight();
  updateTraceTimelineScrubber(getCurrentStepTime());
  fitGraph();
}

function handleSearch(q: any, isTyping = true) {
  const trimmed = (q || '').trim();
  const rawQuery = trimmed.toLowerCase();
  if (isTyping) {
    searchRawQuery = trimmed;
    searchQuery = rawQuery;
    if (!rawQuery) {
      selectedSearchNodeId = null;
      focusedNodeId = null;
      selectedNodeId = null;
      focusedEdge = null;
      selectedEdge = null;
    } else {
      if (selectedSearchNodeId) {
        const selNode = nodeIndex.get(selectedSearchNodeId);
        if (!selNode || rawQuery !== nodeDisplayName(selNode).toLowerCase()) {
          selectedSearchNodeId = null;
          focusedNodeId = null;
          selectedNodeId = null;
        }
      }
      if (focusedEdge) {
        const edgeQuery = `${nodeDisplayName(focusedEdge.from)} -> ${nodeDisplayName(focusedEdge.to)}`.toLowerCase();
        if (rawQuery !== edgeQuery) {
          focusedEdge = null;
          selectedEdge = null;
        }
      }
    }
  } else {
    searchRawQuery = trimmed;
    searchQuery = rawQuery;
  }
  syncSearchClearButton();
  const dropdownQuery = (!isTyping && (selectedSearchNodeId || focusedEdge)) ? '' : (searchRawQuery || searchQuery);
  const dropdownLower = dropdownQuery.toLowerCase();
  const parsed = parseSearchRegex(dropdownQuery);
  const results = (document.getElementById('search-results') as any);
  results.replaceChildren();
  results.hidden = false;
  (document.getElementById('search-input') as any).setAttribute('aria-expanded', 'true');
  (document.querySelector('.search-toggle') as any).setAttribute('aria-expanded', 'true');
  {
    const matches = filterItems(
      filterItems(reactlogData.nodes || [], (n: any) => dropdownLower || n.id === selectedSearchNodeId || ((!hideClientData || !isClientDataNode(n)) && (!changedNodesOnly || !changedNodeIds || changedNodeIds.has(n.id)))).map((n: any) => ({ node: n, score: dropdownQuery ? nodeSearchScore(n, dropdownQuery) : (n.id === selectedSearchNodeId ? -1 : 0) })),
      (m: any) => Number.isFinite(m.score)
    ).sort((a: any, b: any) => a.score - b.score);
    const isEdgeText = dropdownLower.includes('->') || dropdownLower.includes('→');
    const edgeMatches = (dropdownLower && (matches.length === 0 || isEdgeText))
      ? findMatchingEdges(dropdownLower, parsed.regex)
      : [];
    const totalCount = matches.length + edgeMatches.length;
    const summary = document.createElement('div');
    summary.className = 'search-summary';
    summary.setAttribute('role', 'status');
    summary.textContent = totalCount
      ? `${totalCount} matches${totalCount > 50 ? ' · showing first 50' : ''}${selectedSearchNodeId ? ' · click checked item to clear' : ' · ↓ to select'}`
      : '0 matches. Try a node name, regex, or module:name. Press Escape to clear.';
    results.appendChild(summary);
    const moduleQuery = dropdownLower.startsWith('module:') || dropdownLower.startsWith('id:') ? '' : dropdownLower;
    const moduleSizes: Map<string, number> = new Map();
    (reactlogData.nodes || []).forEach((n: any) => { if (nodeGroup(n)) moduleSizes.set(nodeGroup(n), (moduleSizes.get(nodeGroup(n)) || 0) + 1); });
    [...moduleSizes].filter(([name]) => moduleQuery && name.toLowerCase().includes(moduleQuery))
      .sort(([a], [b]) => a.length - b.length).slice(0, 5).forEach(([name, size]) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'search-option search-module';
        button.setAttribute('role', 'option');
        button.setAttribute('aria-selected', 'false');
        button.innerHTML = '<span class="search-item-main"><span class="search-check" aria-hidden="true"></span><span><b>module: ' + escapeHTML(name) + '</b></span></span>'
          + '<span style="color:var(--text-muted);font-size:0.68rem;flex-shrink:0;">' + size + ' node' + (size === 1 ? '' : 's') + '</span>';
        button.onclick = () => filterToModule(name);
        results.appendChild(button);
      });
    edgeMatches.slice(0, 20).forEach((em) => {
      const isSelected = Boolean(focusedEdge && focusedEdge.from === em.from && focusedEdge.to === em.to);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'search-option search-edge' + (isSelected ? ' is-selected' : '');
      button.setAttribute('role', 'option');
      button.setAttribute('aria-selected', String(isSelected));
      const checkSvg = '<span class="search-check" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>';
      button.innerHTML = '<span class="search-item-main">' + checkSvg + '<span><b>' + escapeHTML(`${em.fromLabel} → ${em.toLabel}`) + '</b></span></span><span style="color:var(--text-muted);font-size:0.68rem;flex-shrink:0;">Dependency</span>';
      button.onclick = () => {
        if (isSelected) {
          clearSearchFilter();
          return;
        }
        filterLineageForEdge(em.from, em.to);
        openSecondaryTimelineForFlush();
      };
      results.appendChild(button);
    });
    matches.slice(0, 50).forEach(({node}: any) => {
      const isSelected = selectedSearchNodeId === node.id;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'search-option' + (isSelected ? ' is-selected' : '');
      button.setAttribute('role', 'option');
      button.setAttribute('aria-selected', String(isSelected));
      const kind = nodeKind(node);
      const checkSvg = '<span class="search-check" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>';
      button.innerHTML = '<span class="search-item-main">' + checkSvg + '<span><b>' + nodeLabelHTML(node) + '</b></span></span><span style="color:var(--text-muted);font-size:0.68rem;flex-shrink:0;">' + escapeHTML(kind.label) + '</span>';
      button.onclick = () => {
        if (isSelected) {
          clearSearchFilter();
          return;
        }
        filterLineageForNode(node.id);
        openSecondaryTimelineForFlush();
      };
      results.appendChild(button);
    });
  }
  refreshExploration();
  fitGraph();
}

function resetGraphView() {
  toggleSettingsMenu(false);
  selectedNodeId = null;
  focusedNodeId = null;
  selectedEdge = null;
  focusedEdge = null;
  selectedSearchNodeId = null;
  if (secondaryTimelineMode === 'node') {
    closeSecondaryTimeline();
  }
  searchQuery = '';
  searchRawQuery = '';
  searchMatchedNodeIds.clear();
  selectedStageFilter = null;
  hideClientData = false;
  changedNodesOnly = false;
  (document.getElementById('search-input') as any).value = '';
  closeSearchChoices();
  activeRoles = new Set(['source', 'conductor', 'observer', 'effect', 'output']);
  if (currentViewMode !== 'highlight') setViewMode('highlight');
  setPlaybackSpeed('step');
  refreshExploration();
  renderInspector();
  updateTraceTimelineScrubber(getCurrentStepTime());
  fitGraph();
}

function handleSearchKey(event: any) {
  const input = (document.getElementById('search-input') as any);
  const results = (document.getElementById('search-results') as any);
  const buttons: any[] = Array.from(results!.querySelectorAll('button'));
  if (event.key === 'Escape') {
    event.preventDefault();
    event.stopPropagation();
    // With nothing to clear, Escape closes the list first, then leaves the search box.
    if (!input.value && !searchQuery) {
      const open = !results.hidden;
      // Focusing the box reopens the list, so close it afterwards.
      if (open) input.focus(); else (document.activeElement as HTMLElement | null)?.blur();
      closeSearchChoices();
      return;
    }
    input.value = '';
    handleSearch('');
    input.focus();
    closeSearchChoices();
  } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    if (results.hidden || !buttons.length) return;
    event.preventDefault();
    const index = buttons.indexOf(document.activeElement as any);
    const next = event.key === 'ArrowDown' ? (index + 1) % buttons.length : (index <= 0 ? buttons.length - 1 : index - 1);
    buttons[next].focus();
  } else if (event.key === 'Enter' && event.target === input && !results.hidden && buttons.length) {
    event.preventDefault();
    buttons[0].click();
  }
}

function setupPanZoom() {
  const svg = document.querySelector<SVGSVGElement>('#reactlog-svg');
  if (!svg) return;
  if (svg.dataset.panZoomBound) return;
  svg.dataset.panZoomBound = 'true';
  svg.addEventListener('mousedown', (e: any) => {
    if (e.target.closest('.graph-node, .graph-edge, .graph-edge-hit, .module-collapse-btn, .module-toggle-icon')) return;
    isPanning = true;
    didPan = false;
    panOrigin = { x: e.clientX, y: e.clientY };
    startPan = { x: e.clientX - panOffset.x, y: e.clientY - panOffset.y };
  });
  svg.addEventListener('click', (e: any) => {
    if (didPan || e.target.closest('.graph-node, .graph-edge, .graph-edge-hit, .module-collapse-btn, .module-toggle-icon')) return;
    if (focusedNodeId || selectedNodeId || selectedEdge) clearNodeSelection();
  });
  svg.addEventListener('dblclick', (e: any) => {
    if (e.target.closest('.graph-node, .graph-edge, .graph-edge-hit, .module-collapse-btn, .module-toggle-icon')) return;
    if (focusedNodeId || selectedNodeId || selectedEdge || focusedEdge || searchQuery || selectedSearchNodeId) clearSearchFilter();
  });
  // Nodes are drawn over their box, not inside it, so `:hover` on the box
  // would flicker as the pointer crosses them. Compare positions instead.
  let moduleHoverFrame = 0;
  let hoveredModule: SVGGElement | undefined;
  function setHoveredModule(box?: SVGGElement) {
    if (hoveredModule === box) return;
    hoveredModule?.classList.remove('is-hovered');
    box?.classList.add('is-hovered');
    hoveredModule = box;
  }
  svg.addEventListener('mousemove', ({ clientX, clientY }) => {
    cancelAnimationFrame(moduleHoverFrame);
    moduleHoverFrame = requestAnimationFrame(() => {
      const box = Array.from(svg.querySelectorAll<SVGGElement>('.module-box')).find(module => {
        const rect = module.firstElementChild!.getBoundingClientRect();
        return clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom;
      });
      setHoveredModule(box);
    });
  });
  svg.addEventListener('mouseleave', () => {
    cancelAnimationFrame(moduleHoverFrame);
    setHoveredModule();
  });
  window.addEventListener('mousemove', (e: any) => {
    if (!isPanning) return;
    if (!didPan && Math.hypot(e.clientX - panOrigin.x, e.clientY - panOrigin.y) > 4) didPan = true;
    panOffset = { x: e.clientX - startPan.x, y: e.clientY - startPan.y };
    applyZoom();
  });
  window.addEventListener('mouseup', () => isPanning = false);
  svg.addEventListener('wheel', (e: any) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    const rect = svg.getBoundingClientRect();
    zoomAt(delta, e.clientX - rect.left, e.clientY - rect.top);
  });
}

function applyZoom() {
  const g = (document.getElementById('viewport-g') as any);
  if (g) {
    g.setAttribute('transform', `translate(${panOffset.x}, ${panOffset.y}) scale(${zoomLevel})`);
    g.classList.toggle('is-zoomed-out', zoomLevel < 0.65);
  }
  updateActiveCallout();
}

function zoomAt(factor: any, x?: any, y?: any) {
  const svg = (document.getElementById('reactlog-svg') as any);
  x = x ?? svg.clientWidth / 2;
  y = y ?? svg.clientHeight / 2;
  const next = Math.max(Math.min(0.001, zoomLevel), Math.min(2.5, zoomLevel * factor));
  const ratio = next / zoomLevel;
  panOffset = { x: x - (x - panOffset.x) * ratio, y: y - (y - panOffset.y) * ratio };
  zoomLevel = next;
  applyZoom();
}
function zoomIn() { zoomAt(1.2); }
function zoomOut() { zoomAt(0.8); }
function resetZoom() { zoomLevel = 1; panOffset = { x: 0, y: 0 }; applyZoom(); }
function fitGraph() {
  const svg = (document.getElementById('reactlog-svg') as any);
  const g = (document.getElementById('graph-content') as any);
  if (!svg || !g || !g.childElementCount) return;
  const box = g.getBBox();
  const width = svg.clientWidth, height = svg.clientHeight;
  if (!width || !height || !box.width || !box.height) return;
  zoomLevel = Math.min(1, Math.max(1, width - 48) / box.width, Math.max(1, height - 96) / box.height);
  panOffset = { x: (width - box.width * zoomLevel) / 2 - box.x * zoomLevel,
                 y: (height - box.height * zoomLevel) / 2 - box.y * zoomLevel };
  applyZoom();
}
function isFullscreen() {
  return !!(document.fullscreenElement || (document as any).webkitFullscreenElement || (document as any).mozFullScreenElement || (document as any).msFullscreenElement);
}
function updateFullscreenButton() {
  const btn = (document.getElementById('btn-fullscreen') as any);
  if (!btn) return;
  const fs = isFullscreen();
  btn.setAttribute('aria-label', String(fs ? 'Exit full screen' : 'Full screen'));
  btn.title = fs ? 'Exit full screen' : 'Full screen';
  btn.innerHTML = fs
    ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/></svg>'
    : '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/></svg>';
}
function toggleFullscreen() {
  if (!isFullscreen()) {
    const root = document.documentElement;
    if (root.requestFullscreen) {
      root.requestFullscreen().catch(() => undefined);
    } else if ((root as any).webkitRequestFullscreen) {
      (root as any).webkitRequestFullscreen();
    } else if ((root as any).msRequestFullscreen) {
      (root as any).msRequestFullscreen();
    }
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => undefined);
    } else if ((document as any).webkitExitFullscreen) {
      (document as any).webkitExitFullscreen();
    } else if ((document as any).msExitFullscreen) {
      (document as any).msExitFullscreen();
    }
  }
}
document.addEventListener('fullscreenchange', () => {
  updateFullscreenButton();
  setTimeout(fitGraph, 100);
});
document.addEventListener('webkitfullscreenchange', () => {
  updateFullscreenButton();
  setTimeout(fitGraph, 100);
});

const SOURCE_NODE_TYPES = new Set([
  'input',
  'reactiveval',
  'reactivevalueskey',
  'reactivevaluesnames',
  'reactivevaluesaslist',
  'reactivevaluesaslistall',
]);

function classifyNodeType(ntype: unknown, nid: string, label: string): { role: string; ctype: string } {
  const ctype = String(ntype || 'calc').toLowerCase();
  if (SOURCE_NODE_TYPES.has(ctype) || nid.startsWith('input:') || nid.startsWith('input$')) {
    return { role: 'source', ctype: 'input' };
  }
  if (['observer', 'output', 'effect'].includes(ctype) || nid.startsWith('output:') || nid.startsWith('output$') || nid.startsWith('effect:')) {
    const isEffect =
      ctype === 'effect' ||
      nid.startsWith('effect:') ||
      (ctype === 'observer' && !nid.startsWith('output:') && !nid.startsWith('output$') && /^(?:observe(?:Event)?\b|reactive\.effect\b)/i.test(label));
    return { role: 'observer', ctype: isEffect ? 'effect' : 'output' };
  }
  if (['calc', 'reactive', 'observable'].includes(ctype)) {
    return { role: 'conductor', ctype: 'calc' };
  }
  return { role: 'conductor', ctype };
}

const R_SENTINEL_IDS = new Set(['rNoCtxReactId', 'rNoCtx', 'rDummyReactId']);

function normalizeReactlogData(loadedData: any): ReactlogData {
  checkTraceVersion(loadedData?.trace_version);
  if (!loadedData || typeof loadedData !== 'object') {
    return loadedData;
  }
  if (!Array.isArray(loadedData) && Array.isArray(loadedData.nodes) && Array.isArray(loadedData.events)) {
    const hasSentinel = loadedData.nodes.some((n: any) => n && R_SENTINEL_IDS.has(String(n.reactId || n.id || '')));
    if (!hasSentinel) {
      return loadedData;
    }
    return {
      ...loadedData,
      nodes: loadedData.nodes.filter((n: any) => n && !R_SENTINEL_IDS.has(String(n.reactId || n.id || ''))),
      edges: Array.isArray(loadedData.edges)
        ? loadedData.edges.filter((e: any) => e && !R_SENTINEL_IDS.has(String(e.from || '')) && !R_SENTINEL_IDS.has(String(e.to || '')))
        : []
    };
  }

  const entries = Array.isArray(loadedData) ? loadedData : (loadedData.log || loadedData.events || loadedData.entries || []);
  const rawEvents = entries.filter((entry: any) => entry && typeof entry === 'object');
  const nodesMap: Record<string, any> = Object.create(null);
  const edgesMap: Map<string, any> = new Map();
  const normEvents: any[] = [];
  const invalidations = new Set(['invalidate', 'invalidateStart', 'propagate']);

  let minEpochTime = Infinity;
  let isEpoch = false;
  rawEvents.forEach((item: any) => {
    const t = Number(item.time || item.time_sec || (Number(item.timestamp || 0) / 1000.0) || 0);
    if (t > 100000) isEpoch = true;
    if (t > 0 && t < minEpochTime) minEpochTime = t;
  });
  const baseEpoch = isEpoch && isFinite(minEpochTime) ? minEpochTime : 0;

  rawEvents.forEach((item: any) => {
    const act = item.action || item.event || '';
    const nid = item.reactId || item.node_id || item.id;
    if (!nid || R_SENTINEL_IDS.has(String(nid))) return;
    const rawLbl = item.label || item.node_label;
    const existing = nodesMap[nid];
    if (!existing || act === 'define' || (rawLbl && rawLbl !== nid && (!existing.label || existing.label === nid))) {
      const ntype = item.type || item.node_type || existing?.type || 'calc';
      const resolvedLbl = (rawLbl && rawLbl !== nid) ? String(rawLbl) : String(existing?.label || rawLbl || nid);
      const { role, ctype } = classifyNodeType(ntype, String(nid), resolvedLbl);
      const fallbackName = String(nid).includes(':') ? String(nid).split(':')[1] : (String(nid).includes('$') ? String(nid).split('$')[1] : (resolvedLbl !== String(nid) ? resolvedLbl : String(nid)));
      nodesMap[nid] = {
        id: nid,
        name: fallbackName,
        type: ctype,
        role: role,
        label: resolvedLbl,
        line: item.line ?? existing?.line,
        module: item.module ?? existing?.module,
        render_type: item.render_type ?? existing?.render_type,
        source_file: item.source_file ?? existing?.source_file
      };
    }
  });

  const resolveNodeLabel = (id: any, fallback: any = '') => {
    const sid = String(id || '');
    const mapped = String(nodesMap[sid]?.label || '');
    const fb = String(fallback || '');
    if (mapped && mapped !== sid) return mapped;
    if (fb && fb !== sid) return fb;
    return mapped || fb || sid;
  };

  let initEnd = -1;
  for (const [index, entry] of rawEvents.entries()) {
    const action = entry.action || entry.event;
    if (['userClick', 'userAction', 'userMark'].includes(action)) break;
    if (initEnd >= 0 && action === 'valueChange') {
      const id = String(entry.reactId || entry.node_id || entry.id || '');
      const label = String(entry.label || entry.node_label || '');
      if ((entry.type || entry.node_type) === 'input' || id.startsWith('input:') || label.startsWith('input.')) break;
    }
    if (action === 'queueEmpty') initEnd = index;
  }

  const isolateDepthBySession: Map<string, number> = new Map();
  // Shiny puts a node's file and lines on its context, not on the node.
  const contextSource: Map<string, { source_file: string; line: number; endLine: number }> = new Map();
  rawEvents.forEach((item: any) => {
    if (Array.isArray(item.srcref) && item.srcfile && item.ctxId) {
      contextSource.set(item.ctxId, { source_file: String(item.srcfile), line: item.srcref[0], endLine: item.srcref[2] });
    }
    const node = nodesMap[item.reactId], source = contextSource.get(item.ctxId);
    if (node && source && node.line === undefined && (item.action || item.event) === 'enter') Object.assign(node, source);
  });

  rawEvents.forEach((item: any, rawIndex: number) => {
    const step = normEvents.length;
    const act = item.action || item.event || '';
    const sessKey = String(item.session || loadedData.session || 'default');
    if (act === 'isolateEnter') {
      isolateDepthBySession.set(sessKey, (isolateDepthBySession.get(sessKey) || 0) + 1);
    } else if (act === 'isolateExit') {
      isolateDepthBySession.set(sessKey, Math.max(0, (isolateDepthBySession.get(sessKey) || 0) - 1));
    }

    const nid = item.reactId || item.node_id || item.id;
    const lbl = resolveNodeLabel(nid, item.label || item.node_label);
    const ntype = item.type || item.node_type || nodesMap[nid]?.type || 'calc';
    const depFrom = item.depOnReactId || item.dependsOn || item.edge_from;
    const depTo = nid || item.reactId || item.edge_to;
    const depFromLbl = depFrom ? resolveNodeLabel(depFrom) : '';
    const depToLbl = depTo ? resolveNodeLabel(depTo, lbl) : lbl;
    const rawT = Number(item.time || item.time_sec || (Number(item.timestamp || 0) / 1000.0) || 0);
    const tSec = Math.max(0, baseEpoch > 0 ? (rawT - baseEpoch) : rawT);
    const tMs = Number(item.timestamp || (tSec * 1000));
    const prov = item.provenance || 'observed';
    const phase = item.phase || (rawIndex <= initEnd || ['define', 'analysisInit', 'createContext', 'sessionInit'].includes(act) ? 'init' : 'interaction');
    const isIsolated = Boolean(item.isolate || (isolateDepthBySession.get(sessKey) || 0) > 0);

    if (act === 'dependsOn' && depFrom && depTo && !R_SENTINEL_IDS.has(String(depFrom)) && !R_SENTINEL_IDS.has(String(depTo))) {
      const edgeKey = `${depFrom}==>${depTo}`;
      const prevEdge = edgesMap.get(edgeKey);
      if (!prevEdge) {
        edgesMap.set(edgeKey, { from: depFrom, to: depTo, ...(isIsolated ? { isolated: true } : {}) });
      } else if (!isIsolated && prevEdge.isolated) {
        edgesMap.set(edgeKey, { from: depFrom, to: depTo });
      }
    }

    let details = item.details;
    if (!details) {
      if (act === 'define') details = `Defined reactive node '${lbl}'`;
      else if (act === 'dependsOn') details = `Dependency: '${depFromLbl}' used by '${depToLbl}'`;
      else if (act === 'dependsOnRemove') details = `Removed dependency: '${depFromLbl}' used by '${depToLbl}'`;
      else if (act === 'invalidate' || act === 'invalidateEnd') details = `Invalidated '${lbl}'`;
      else if (act === 'invalidateStart') details = `Invalidating '${lbl}'`;
      else if (act === 'valueChange' || act === 'inputChange') details = `Value change for '${lbl}': ${item.value !== undefined ? String(item.value) : ''}`;
      else if (act === 'enter' || act === 'wouldEvaluate') details = `Evaluating '${lbl}'`;
      else if (act === 'exit' || act === 'ordered') details = `Completed evaluation of '${lbl}'`;
      else if (act === 'idle' || act === 'queueEmpty') details = 'Idle';
      else details = lbl ? `Event '${act}' on '${lbl}'` : `Event '${act}'`;
    }

    if (act === 'userMark') {
      const label = String(item.label || 'Bookmark');
      const title = `🔖 ${label}`;
      normEvents.push({
        step, action: act, event: act, node_label: title, label: title, type: 'mark',
        phase: 'interaction', session: sessKey, time: tSec, time_sec: tSec,
        provenance: prov, details: `User mark: ${label}`, line: item.line, source_file: item.source_file,
        mark_wave: { is_mark: true, start_step: step, end_step: step, start_time: tSec, end_time: tSec,
          trigger_label: title, short_label: `🔖 ${label.slice(0, 20)}`, human_action: `Mark: ${label}` },
      });
      return;
    }
    const isInvalidation = invalidations.has(act);
    normEvents.push({
      ...(isInvalidation && {
        invalidated_node_ids: item.invalidated_node_ids || (nid ? [nid] : []),
        invalidated_node_labels: item.invalidated_node_labels || (lbl ? [lbl] : []),
      }),
      step,
      ctxId: item.ctxId,
      action: act,
      event: act,
      id: nid,
      reactId: nid,
      node_id: nid,
      label: lbl,
      node_label: lbl,
      type: ntype,
      node_type: ntype,
      status: item.status || (act === 'define' ? 'discovered' : (act === 'invalidate' ? 'affected' : 'scheduled')),
      phase: phase,
      provenance: prov,
      session: sessKey,
      time: tSec,
      time_sec: tSec,
      timestamp: tMs,
      value: item.value !== undefined ? String(item.value) : null,
      depOnReactId: depFrom,
      edge_from: depFrom,
      edge_to: depTo,
      isolate: isIsolated,
      details: details,
      error: item.error,
      silentCancel: item.silentCancel,
      cancelled: item.cancelled,
      reason: item.reason,
      propagatedFrom: item.propagatedFrom,
      line: item.line,
      source_file: item.source_file,
      plot: item.plot
    });

  });

  const finalNodes = Object.values(nodesMap);
  const finalEdges = Array.from(edgesMap.values());

  return {
    success: true,
    version: (!Array.isArray(loadedData) && loadedData.version) || "1.0",
    session: (!Array.isArray(loadedData) && loadedData.session) || "default",
    title: loadedData.title,
    sources: loadedData.sources,
    entry_file: loadedData.entry_file,
    nodes: finalNodes,
    edges: finalEdges,
    events: normEvents,
    log: normEvents,
    summary: `Loaded Reactlog: ${finalNodes.length} nodes, ${finalEdges.length} edges, ${normEvents.length} log events`
  };
}

function loadReactlogObject(loadedData: any, title = "Reactlog") {
  const normalized = normalizeReactlogData(loadedData);
  if (!Array.isArray(normalized?.events)) throw new Error('Expected a Reactlog event list');
  clearInterval(playTimer);
  playTimer = null;
  isPlaying = false;
  realtimePlayLastTick = null;
  const video = document.querySelector<HTMLVideoElement>('#session-video');
  video?.pause();
  if (video && !(normalized.video_path && normalized.video_path === reactlogData.video_path)) {
    disconnectVideo?.();
    document.getElementById('video-panel')?.remove();
    document.getElementById('video-tab')?.remove();
    document.getElementById('video-speed-setting')!.hidden = true;
  }
  const play = document.getElementById('btn-play')!;
  play.textContent = '▶ Play';
  play.setAttribute('aria-label', 'Play timeline');
  play.title = 'Play / Pause (Space)';
  reactlogData = normalized;
  document.title = normalized.title || title;
  document.querySelector('.brand-title')!.textContent = document.title;
  rawAppSource = null;
  displayedSourceFile = '';
  highlightedSourceCache.clear();
  if (isSourceDrawerOpen) toggleSourceDrawer();
  document.getElementById('insp-source-drawer')!.hidden = true;
  document.querySelector('#insp-source-code code')!.replaceChildren();
  document.getElementById('insp-source-refs')!.replaceChildren();
  document.querySelector('#source-panel code')!.replaceChildren();
  const sourceSelect = document.querySelector<HTMLSelectElement>('#source-file-select')!;
  sourceSelect.replaceChildren();
  sourceSelect.hidden = true;
  showSidebarPanel('timeline');
  selectedSearchNodeId = null;
  activeBurstIndex = 0;
  selectedNodeId = null;
  focusedNodeId = null;
  selectedEdge = null;
  focusedEdge = null;
  collapsedModules.clear();
  graphSeekTime = null;
  currentStep = 0;
  searchQuery = '';
  searchRawQuery = '';
  searchMatchedNodeIds.clear();
  selectedStageFilter = null;
  (document.getElementById('search-input') as any).value = '';
  closeSearchChoices();
  activeRoles = new Set(['source', 'conductor', 'observer', 'effect', 'output']);
  hideClientData = true;
  changedNodesOnly = false;
  eventListScope = null;
  init();
}

function importReactlogJson() {
  (document.getElementById('json-menu') as any)?.hidePopover?.();
  (document.getElementById('reactlog-file-input') as any)?.click();
}

function exportReactlogJson() {
  (document.getElementById('json-menu') as any)?.hidePopover?.();
  const json = JSON.stringify({ ...reactlogData, ...traceForReplay(reactlogData) }, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const rawTitle = ((document.querySelector('.brand-title') as any)?.textContent || 'reactlog')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'reactlog';
  const link = document.createElement('a');
  link.href = url;
  link.download = `${rawTitle}-reactlog.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function handleReactlogFileUpload(e: any) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (evt: any) => {
    try {
      const parsed = JSON.parse(evt.target.result);
      loadReactlogObject(parsed, file.name.replace(/\.json$/i, ''));
    } catch (err: any) {
      alert('Error parsing JSON file: ' + err.message);
    } finally {
      e.target.value = '';
    }
  };
  reader.readAsText(file);
}

function positionAnchoredPopover(anchor: any, popover: any) {
  if (typeof CSS !== 'undefined' && CSS.supports && CSS.supports('position-area', 'block-end')) return;
  const a = anchor.getBoundingClientRect();
  const pad = 8;
  popover.style.top = '0px';
  popover.style.left = '0px';
  const rect = popover.getBoundingClientRect();
  const vw = window.innerWidth, vh = window.innerHeight;
  const left = Math.max(pad, Math.min(vw - rect.width - pad, a.right - rect.width));
  let top = a.bottom + 6;
  if (top + rect.height + pad > vh && a.top - rect.height - 6 >= pad) {
    top = a.top - rect.height - 6;
  }
  popover.style.left = `${Math.round(left)}px`;
  popover.style.top = `${Math.round(top)}px`;
}

function setupAnchoredPopover(buttonId: any, popoverId: any) {
  const btn = (document.getElementById(buttonId) as any);
  const pop = (document.getElementById(popoverId) as any);
  if (!btn || !pop) return;
  pop.addEventListener('toggle', (e: any) => {
    const open = e.newState === 'open';
    btn.setAttribute('aria-expanded', String(open));
    btn.classList.toggle('is-active', open);
    if (open) positionAnchoredPopover(btn, pop);
  });
  window.addEventListener('resize', () => {
    if (pop.matches(':popover-open')) positionAnchoredPopover(btn, pop);
  });
}

document.addEventListener('keydown', (e: any) => {
  const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
  const isInput = (tag === 'input' && e.target.type !== 'range') || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable);
  const searchInput = document.getElementById('search-input') as HTMLInputElement;
  if (e.key === '/' && !isInput) {
    e.preventDefault();
    searchInput.focus();
    searchInput.select();
    return;
  }

  if (isInput) {
    if (e.target.id === 'scrubber-range' && !e.shiftKey && !e.altKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      e.preventDefault();
      if (e.key === 'ArrowLeft') stepBack();
      else stepForward();
      return;
    }
    if (e.key === 'Escape') {
      const openPopover = (document.querySelector('[popover]:popover-open') as any);
      if (openPopover) {
        openPopover.hidePopover?.();
        e.preventDefault();
        return;
      }
      const modal = (document.getElementById('shortcuts-modal') as any);
      if (modal && !modal.hidden) {
        toggleShortcutsModal();
        e.preventDefault();
        return;
      }
      const settingsMenu = (document.getElementById('settings-menu') as any);
      if (settingsMenu && !settingsMenu.hidden) {
        toggleSettingsMenu(false);
        e.preventDefault();
        return;
      }
      const rawJsonPanel = document.getElementById('raw-json-panel');
      if (rawJsonPanel && !rawJsonPanel.hidden) {
        toggleRawJsonPanel(false);
        e.preventDefault();
        return;
      }
    }
    return;
  }

  if (e.key === 'Escape') {
    const openPopover = (document.querySelector('[popover]:popover-open') as any);
    if (openPopover) {
      openPopover.hidePopover?.();
      e.preventDefault();
      return;
    }
    const modal = (document.getElementById('shortcuts-modal') as any);
    if (modal && !modal.hidden) {
      toggleShortcutsModal();
      e.preventDefault();
      return;
    }
    const settingsMenu = (document.getElementById('settings-menu') as any);
    if (settingsMenu && !settingsMenu.hidden) {
      toggleSettingsMenu(false);
      e.preventDefault();
      return;
    }
    const rawJsonPanel = document.getElementById('raw-json-panel');
    if (rawJsonPanel && !rawJsonPanel.hidden) {
      toggleRawJsonPanel(false);
      e.preventDefault();
      return;
    }
    // With a search: clear it and leave the cursor in the empty search box.
    if (searchQuery || searchInput.value) {
      clearSearchFilter();
      searchInput.focus();
      e.preventDefault();
      return;
    }
    if (selectedNodeId || selectedEdge) {
      clearNodeSelection();
      e.preventDefault();
      return;
    }
    if (secondaryTimelineMode) {
      closeSecondaryTimeline();
      e.preventDefault();
      return;
    }
    (document.activeElement as HTMLElement | null)?.blur();
  }

  if ((e.shiftKey && e.key === 'ArrowLeft') || e.key === '[') {
    e.preventDefault();
    prevFlush();
  } else if ((e.shiftKey && e.key === 'ArrowRight') || e.key === ']') {
    e.preventDefault();
    nextFlush();
  } else if (e.altKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
    e.preventDefault();
    seekTimelineStop('output', e.key === 'ArrowLeft' ? -1 : 1);
  } else if (e.altKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
    e.preventDefault();
    seekTimelineStop('mark', e.key === 'ArrowUp' ? -1 : 1);
  } else if (e.key === 'f' || e.key === 'F') {
    e.preventDefault();
    setViewMode(currentViewMode === 'flush' ? 'highlight' : 'flush');
  } else if ((e.key === 'l' || e.key === 'L') && !e.metaKey && !e.ctrlKey && !e.altKey) {
    e.preventDefault();
    toggleRawJsonPanel();
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    stepBack();
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    stepForward();
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    prevAction();
  } else if (e.key === 'ArrowDown') {
    e.preventDefault();
    nextAction();
  } else if (e.key === ' ' || e.code === 'Space') {
    e.preventDefault();
    togglePlay();
  } else if (e.key === 'Home') {
    e.preventDefault();
    seekTo(0);
  } else if (e.key === 'End') {
    e.preventDefault();
    const evs = reactlogData.events || reactlogData.log || [];
    seekTo(Math.max(0, evs.length - 1));
  } else if (e.key === '?') {
    e.preventDefault();
    toggleShortcutsModal();
  }
});

window.addEventListener('DOMContentLoaded', () => {
  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    if (!event.target.closest('.search-wrap')) closeSearchChoices();
    if (!event.target.closest('.settings-wrap')) toggleSettingsMenu(false);
    const nodeButton = event.target.closest<HTMLElement>('[data-node-id]');
    if (nodeButton?.dataset.nodeId) {
      selectNode(nodeButton.dataset.nodeId);
      return;
    }
    const jumpButton = event.target.closest<HTMLElement>('[data-seek-step]');
    if (jumpButton?.dataset.seekStep) {
      seekTo(Number(jumpButton.dataset.seekStep));
    }
  });
  setupAnchoredPopover('btn-graph-legend', 'graph-legend-popover');
  setupAnchoredPopover('btn-json-menu', 'json-menu');
  setupPanZoom();
  setupVideoSync();
  init();
  new ResizeObserver(() => fitGraph()).observe((document.getElementById('graph-container') as any));
});


if (typeof window !== "undefined") {
  Object.defineProperties(window, {
    zoomLevel: { get: () => zoomLevel, configurable: true },
    panOffset: { get: () => panOffset, configurable: true },
    currentStep: { get: () => currentStep, configurable: true },
    selectedNodeId: { get: () => selectedNodeId, configurable: true },
    allBursts: { get: () => allBursts, configurable: true },
    actionWaves: { get: () => actionWaves, configurable: true },
    activeBurstIndex: { get: () => activeBurstIndex, configurable: true },
    playbackSpeed: { get: () => playbackSpeed, configurable: true }
  });
}

export {
  getActiveTheme,
  updateThemeButton,
  toggleTheme,
  initTheme,
  buildGraphIndices,
  getUpstreamNodes,
  getDownstreamNodes,
  getActiveLineageSet,
  syncSearchClearButton,
  filterLineageForNode,
  filterLineageForEdge,
  filterItems,
  cleanName,
  friendlyNodeName,
  formatHumanValue,
  waveToBurst,
  buildActionWaves,
  getCurrentStepTime,
  initTraceTimeline,
  openSecondaryTimelineForFlush,
  openSecondaryTimelineForNode,
  toggleSecondaryTimelineForFlush,
  closeSecondaryTimeline,
  renderSecondaryTimeline,
  updateTraceTimelineScrubber,
  nextAction,
  prevAction,
  getCurrentFlushIndex,
  getActiveFlushNodeIds,
  selectFlush,
  isIdleEvent,
  seekTimelineStop,
  prevFlush,
  nextFlush,
  setViewMode,
  setPlaybackSpeed,
  filterFlushStage,
  toggleCollapseAllModules,
  nodeRoleKey,
  isClientDataNode,
  syncRoleFilterButtons,
  toggleRoleFilter,
  findChangedNodes,
  toggleChangedNodes,
  setClientDataVisibility,
  toggleClientData,
  toggleUnusedNodes,
  updateFlushUI,
  getScopedNodes,
  refreshExploration,
  updateFilterState,
  init,
  isErrorEvent,
  reactiveEventState,
  graphStateAtStep,
  nodeKind,
  toggleInspector,
  closeSidebarAndClearSelection,
  toggleSettingsMenu,
  showSidebarPanel,
  toggleRecording,
  escapeHTML,
  formatTime,
  formatPreciseTime,
  toggleRawJsonPanel,
  nodeDisplayName,
  formatEventDetails,
  nodeLabelHTML,
  graphNodeLabel,
  renderEventList,
  explainWhyNodeRan,
  renderInspector,
  highlightedSourceLines,
  sourceLineHTML,
  nodeSource,
  showSourceFile,
  renderInlineSource,
  toggleSourceDrawer,
  selectNode,
  selectEdge,
  clearNodeSelection,
  toggleModule,
  renderPlotPreview,
  getNodeExecutionCounts,
  toggleShortcutsModal,
  getNodeShapePath,
  renderGraph,
  highlightDependencies,
  resetHighlight,
  seekTo,
  updateActionToast,
  setupVideoSync,
  updateSourceHighlight,
  togglePlay,
  stepForward,
  stepBack,
  resetTimeline,
  nodeSearchScore,
  closeSearchChoices,
  toggleSearchChoices,
  clearSearchFilter,
  handleSearch,
  resetGraphView,
  handleSearchKey,
  setupPanZoom,
  applyZoom,
  zoomAt,
  zoomIn,
  zoomOut,
  resetZoom,
  fitGraph,
  isFullscreen,
  updateFullscreenButton,
  toggleFullscreen,
  normalizeReactlogData,
  loadReactlogObject,
  importReactlogJson,
  exportReactlogJson,
  handleReactlogFileUpload,
  positionAnchoredPopover,
  setupAnchoredPopover
};
