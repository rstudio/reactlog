import dagre from "dagre";

export interface Point { x: number; y: number }
export interface Size { width: number; height: number }
export interface Rect extends Point, Size {}
export interface GraphLayout {
  // Node centres, with the top-left of the whole layout at 0,0.
  positions: Map<string, Point>;
  // Edge routes keyed by edgeKey(): every point from source to target.
  routes: Map<string, Point[]>;
  width: number;
  height: number;
}
export interface BoxLayout extends GraphLayout {
  // One rectangle per box name; "" is the frame around the whole graph.
  boxes: Map<string, Rect>;
}
interface Edge { from: string; to: string }

const RANK_GAP = 110, NODE_GAP = 34, BLOCK_GAP = 70;
// A column of end nodes longer than this is split into several columns.
const MAX_COLUMN = 8, MAX_SPLIT = 6, FAN_GAP = 60;
// Inside a box: side padding, room for the title, and a free lane above and
// below the nodes where edges from outside travel.
const PAD = 40, HEAD = 36, LANE = 28;

export function edgeKey(from: string, to: string) {
  return from + "\u0000" + to;
}

interface Block extends Size { positions: Map<string, Point>; routes: Map<string, Point[]> }

// Dagre ranks one connected graph well, but it stacks unconnected parts in a
// single column. So each connected part is ranked on its own and the parts are
// then packed side by side; nodes with no edge fill a grid at the end.
export function layoutGraph(
  ids: readonly string[],
  edges: readonly Edge[],
  unit: Size,
  aspect = 1.6,
  sizeOf: (id: string) => Size = () => unit
): GraphLayout {
  const root = new Map(ids.map(id => [id, id]));
  const find = (id: string): string => {
    let top = id;
    while (root.get(top) !== top) top = root.get(top)!;
    root.set(id, top);
    return top;
  };
  const inside = edges.filter(e => root.has(e.from) && root.has(e.to) && e.from !== e.to);
  inside.forEach(e => root.set(find(e.from), find(e.to)));
  const parts = new Map<string, { ids: string[]; edges: Edge[] }>();
  ids.forEach(id => {
    const key = find(id);
    if (!parts.has(key)) parts.set(key, { ids: [], edges: [] });
    parts.get(key)!.ids.push(id);
  });
  inside.forEach(e => parts.get(find(e.from))!.edges.push(e));

  const stepX = unit.width + RANK_GAP, stepY = unit.height + NODE_GAP;
  const blocks: Block[] = [], single: string[] = [];
  parts.forEach(part => {
    const first = part.ids[0]!;
    if (part.ids.length === 1) {
      const size = sizeOf(first);
      if (size === unit) single.push(first);
      else blocks.push({ ...size, positions: new Map([[first, { x: size.width / 2, y: size.height / 2 }]]), routes: new Map() });
      return;
    }
    // Many inputs feeding one node, or many outputs fed by one, would make a
    // single very tall column. Lay such a set out as a grid of a few columns
    // (a "fan") that dagre sees as one large node.
    const targets = new Map<string, string[]>(), origins = new Map<string, string[]>();
    part.edges.forEach(e => {
      targets.set(e.from, [...(targets.get(e.from) ?? []), e.to]);
      origins.set(e.to, [...(origins.get(e.to) ?? []), e.from]);
    });
    // End nodes that share the same neighbours go in the same fan.
    const leaves = new Map<string, string[]>();
    part.ids.forEach(id => {
      const out = targets.get(id), into = origins.get(id);
      if ((out && into) || sizeOf(id) !== unit) return;
      const key = (out ? "fan:to:" : "fan:from:") + [...(out ?? into)!].sort().join("\n");
      leaves.set(key, [...(leaves.get(key) ?? []), id]);
    });
    const fanOf = new Map<string, string>(), fans = new Map<string, { ids: string[]; columns: number } & Size>();
    leaves.forEach((ids, key) => {
      if (ids.length <= MAX_COLUMN) return;
      const columns = Math.min(MAX_SPLIT, Math.max(2, Math.ceil(Math.sqrt(ids.length * 2 * stepY / (unit.width + FAN_GAP)))));
      const rows = Math.ceil(ids.length / columns);
      fans.set(key, { ids, columns, width: columns * (unit.width + FAN_GAP) - FAN_GAP, height: rows * stepY - NODE_GAP });
      ids.forEach(id => fanOf.set(id, key));
    });
    const graph = new dagre.graphlib.Graph()
      .setGraph({ rankdir: "LR", ranksep: RANK_GAP, nodesep: NODE_GAP, edgesep: NODE_GAP / 2 });
    part.ids.forEach(id => { if (!fanOf.has(id)) graph.setNode(id, { ...sizeOf(id) }); });
    fans.forEach((fan, key) => graph.setNode(key, { width: fan.width, height: fan.height }));
    // Two fans can share an edge when every node of one feeds every node of the other.
    part.edges.forEach(e => graph.setEdge(fanOf.get(e.from) ?? e.from, fanOf.get(e.to) ?? e.to, {}));
    dagre.layout(graph);

    const positions = new Map<string, Point>(), lanes = new Map<string, Point[]>();
    part.ids.forEach(id => { if (!fanOf.has(id)) positions.set(id, { x: graph.node(id).x, y: graph.node(id).y }); });
    fans.forEach((fan, key) => {
      const centre = graph.node(key), left = centre.x - fan.width / 2, top = centre.y - fan.height / 2;
      const out = key.startsWith("fan:to:"), edgeX = out ? left + fan.width : left, side = out ? 1 : -1;
      fan.ids.forEach((id, i) => {
        const column = i % fan.columns, row = Math.floor(i / fan.columns);
        const at = { x: left + unit.width / 2 + column * (unit.width + FAN_GAP), y: top + unit.height / 2 + row * stepY };
        positions.set(id, at);
        // From an inner column, run along the gap under the row so the edge stays off the other cards.
        const laneY = at.y + stepY / 2;
        lanes.set(id, column === (out ? fan.columns - 1 : 0) ? [] : [
          { x: at.x + side * (unit.width + FAN_GAP) / 2, y: laneY }, { x: edgeX, y: laneY },
        ]);
      });
    });
    const point = (p: Point) => ({ x: p.x, y: p.y });
    const routes = new Map(part.edges.map(e => {
      const dagreRoute: Point[] = graph.edge(fanOf.get(e.from) ?? e.from, fanOf.get(e.to) ?? e.to).points.map(point);
      let points = dagreRoute;
      if (fanOf.has(e.from)) points = [positions.get(e.from)!, ...lanes.get(e.from)!, ...points.slice(1)];
      if (fanOf.has(e.to)) points = [...points.slice(0, -1), ...[...lanes.get(e.to)!].reverse(), positions.get(e.to)!];
      return [edgeKey(e.from, e.to), points] as [string, Point[]];
    }));
    blocks.push({ width: graph.graph().width, height: graph.graph().height, positions, routes });
  });

  const area = blocks.reduce((sum, b) => sum + (b.width + BLOCK_GAP) * (b.height + BLOCK_GAP), single.length * stepX * stepY);
  const limit = Math.max(Math.sqrt(area / aspect), ...blocks.map(b => b.height), unit.height);

  // Fill columns top to bottom, widest parts first so narrow ones share a column.
  const layout: GraphLayout = { positions: new Map(), routes: new Map(), width: 0, height: 0 };
  const columns: { x: number; width: number; y: number }[] = [];
  const place = (block: Block) => {
    let column = columns.find(c => c.width >= block.width && c.y + block.height <= limit);
    if (!column) {
      column = { x: layout.width ? layout.width + BLOCK_GAP : 0, width: block.width, y: 0 };
      columns.push(column);
    }
    const { x, y } = column;
    block.positions.forEach((p, id) => layout.positions.set(id, { x: p.x + x, y: p.y + y }));
    block.routes.forEach((points, key) => layout.routes.set(key, points.map(p => ({ x: p.x + x, y: p.y + y }))));
    layout.width = Math.max(layout.width, x + block.width);
    layout.height = Math.max(layout.height, y + block.height);
    column.y += block.height + BLOCK_GAP;
  };
  blocks.sort((a, b) => b.width - a.width || b.height - a.height).forEach(place);
  if (single.length) {
    const perColumn = Math.max(1, Math.floor((limit + NODE_GAP) / stepY));
    place({
      width: Math.ceil(single.length / perColumn) * stepX - RANK_GAP,
      height: Math.min(single.length, perColumn) * stepY - NODE_GAP,
      positions: new Map(single.map((id, i) => [id, {
        x: unit.width / 2 + Math.floor(i / perColumn) * stepX,
        y: unit.height / 2 + (i % perColumn) * stepY,
      }])),
      routes: new Map(),
    });
  }
  return layout;
}

// Lays out nodes that may sit in named boxes (Shiny modules or groups). Each
// box is laid out on its own, then the boxes and the unboxed nodes are laid out
// together with every box standing in as one large node.
export function layoutBoxes(
  nodes: readonly { id: string; box: string }[],
  edges: readonly Edge[],
  unit: Size,
  aspect = 1.6
): BoxLayout {
  const boxOf = new Map(nodes.map(n => [n.id, n.box]));
  const members = new Map<string, string[]>();
  nodes.forEach(n => members.set(n.box, [...(members.get(n.box) ?? []), n.id]));
  const known = edges.filter(e => boxOf.has(e.from) && boxOf.has(e.to) && e.from !== e.to);

  const inner = new Map<string, GraphLayout>(), sizes = new Map<string, Size>();
  members.forEach((ids, name) => {
    if (!name) return;
    const layout = layoutGraph(ids, known.filter(e => boxOf.get(e.from) === name && boxOf.get(e.to) === name), unit, aspect);
    inner.set(name, layout);
    sizes.set("box:" + name, { width: Math.max(320, layout.width + 2 * PAD), height: layout.height + HEAD + 2 * LANE });
  });

  const outerId = (id: string) => boxOf.get(id) ? "box:" + boxOf.get(id) : id;
  const outerEdges = new Map<string, Edge>();
  known.forEach(e => {
    const from = outerId(e.from), to = outerId(e.to);
    if (from !== to) outerEdges.set(edgeKey(from, to), { from, to });
  });
  const outer = layoutGraph(
    [...(members.get("") ?? []), ...sizes.keys()], [...outerEdges.values()], unit, aspect, id => sizes.get(id) ?? unit
  );

  const result: BoxLayout = { positions: new Map(), routes: new Map(), boxes: new Map(), width: outer.width, height: outer.height };
  const origins = new Map<string, Point>([["", { x: 0, y: 0 }]]);
  sizes.forEach((size, id) => {
    const centre = outer.positions.get(id)!, name = id.slice(4);
    const rect = { x: centre.x - size.width / 2, y: centre.y - size.height / 2, ...size };
    result.boxes.set(name, rect);
    origins.set(name, { x: rect.x + PAD, y: rect.y + HEAD + LANE });
  });
  const shifted = (p: Point, box: string) => ({ x: p.x + origins.get(box)!.x, y: p.y + origins.get(box)!.y });
  nodes.forEach(n => result.positions.set(n.id, shifted((n.box ? inner.get(n.box)! : outer).positions.get(n.id)!, n.box)));

  // A node in a box reaches the box edge directly from the outermost column;
  // from any other column it first steps into the free gap beside it, then
  // runs along the lane at the top or bottom of the box.
  const throughBox = (id: string, side: 1 | -1): Point[] => {
    const name = boxOf.get(id)!, rect = result.boxes.get(name)!, layout = inner.get(name)!;
    const at = result.positions.get(id)!, local = layout.positions.get(id)!;
    const edgeX = side > 0 ? rect.x + rect.width : rect.x;
    const columns = [...layout.positions.values()].map(p => p.x);
    if (local.x === (side > 0 ? Math.max(...columns) : Math.min(...columns))) return [{ x: edgeX, y: at.y }];
    const laneY = local.y < layout.height / 2 ? rect.y + HEAD + LANE / 2 : rect.y + rect.height - LANE / 2;
    return [{ x: at.x + side * (unit.width + RANK_GAP) / 2, y: laneY }, { x: edgeX, y: laneY }];
  };
  known.forEach(e => {
    const from = result.positions.get(e.from)!, to = result.positions.get(e.to)!;
    const start = { x: from.x + unit.width / 2, y: from.y }, end = { x: to.x - unit.width / 2, y: to.y };
    const fromBox = boxOf.get(e.from)!, toBox = boxOf.get(e.to)!;
    let points: Point[];
    if (fromBox === toBox) {
      const route = (fromBox ? inner.get(fromBox)! : outer).routes.get(edgeKey(e.from, e.to))!.map(p => shifted(p, fromBox));
      points = to.x > from.x ? [start, ...route.slice(1, -1), end] : route;
    } else {
      const between = outer.routes.get(edgeKey(outerId(e.from), outerId(e.to)))!.slice(1, -1);
      points = [
        start, ...(fromBox ? throughBox(e.from, 1) : []), ...between,
        ...(toBox ? throughBox(e.to, -1).reverse() : []), end,
      ];
    }
    result.routes.set(edgeKey(e.from, e.to), points);
  });
  result.boxes.set("", { x: -PAD, y: -HEAD, width: Math.max(320, outer.width + 2 * PAD), height: outer.height + HEAD + PAD });
  return result;
}
