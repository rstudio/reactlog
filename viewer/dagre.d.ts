declare module "dagre" {
  interface Point { x: number; y: number }
  class Graph {
    setGraph(label: Record<string, unknown>): this;
    setNode(id: string, label: { width: number; height: number }): this;
    setEdge(from: string, to: string, label?: Record<string, unknown>): this;
    node(id: string): Point;
    edge(from: string, to: string): { points: Point[] };
    graph(): { width: number; height: number };
  }
  const dagre: { graphlib: { Graph: typeof Graph }; layout(graph: Graph): void };
  export default dagre;
}
