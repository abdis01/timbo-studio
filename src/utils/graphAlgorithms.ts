export interface GraphNodeData {
  id: string;
  label: string;
  x?: number;
  y?: number;
}

export interface GraphEdgeData {
  id: string;
  source: string;
  target: string;
  weight: number;
}

export interface GraphStep {
  stepIndex: number;
  currentNode: string | null;
  visited: string[];
  frontier: string[];
  highlightedEdges: string[];
  distances: Record<string, number>;
  path: string[];
  description: string;
}

function buildAdjacency(
  nodes: GraphNodeData[],
  edges: GraphEdgeData[]
): Record<string, Array<{ to: string; weight: number; edgeId: string }>> {
  const adj: Record<string, Array<{ to: string; weight: number; edgeId: string }>> = {};
  for (const n of nodes) {
    adj[n.id] = [];
  }
  for (const e of edges) {
    if (adj[e.source] && adj[e.target]) {
      adj[e.source].push({ to: e.target, weight: e.weight, edgeId: e.id });
      adj[e.target].push({ to: e.source, weight: e.weight, edgeId: e.id });
    }
  }
  for (const key of Object.keys(adj)) {
    adj[key].sort((a, b) => a.to.localeCompare(b.to));
  }
  return adj;
}

export function runBFS(
  nodes: GraphNodeData[],
  edges: GraphEdgeData[],
  startId: string,
  targetId?: string
): GraphStep[] {
  const adj = buildAdjacency(nodes, edges);
  if (!adj[startId]) return [];

  const steps: GraphStep[] = [];
  const visited = new Set<string>([startId]);
  const parent: Record<string, string | null> = { [startId]: null };
  const parentEdge: Record<string, string | null> = { [startId]: null };
  const queue: string[] = [startId];
  const treeEdges: string[] = [];

  steps.push({
    stepIndex: 0,
    currentNode: startId,
    visited: [startId],
    frontier: [...queue],
    highlightedEdges: [],
    distances: { [startId]: 0 },
    path: [],
    description: `Initialize BFS queue at node ${startId}.`,
  });

  const distances: Record<string, number> = { [startId]: 0 };

  while (queue.length > 0) {
    const u = queue.shift()!;
    if (targetId && u === targetId) {
      const path = reconstructPath(parent, startId, targetId);
      steps.push({
        stepIndex: steps.length,
        currentNode: u,
        visited: Array.from(visited),
        frontier: [...queue],
        highlightedEdges: [...treeEdges],
        distances: { ...distances },
        path,
        description: `Reached target ${targetId} in ${distances[u]} hops: ${path.join(' -> ')}.`,
      });
      return steps;
    }

    for (const neighbor of adj[u]) {
      if (!visited.has(neighbor.to)) {
        visited.add(neighbor.to);
        parent[neighbor.to] = u;
        parentEdge[neighbor.to] = neighbor.edgeId;
        distances[neighbor.to] = distances[u] + 1;
        treeEdges.push(neighbor.edgeId);
        queue.push(neighbor.to);

        steps.push({
          stepIndex: steps.length,
          currentNode: u,
          visited: Array.from(visited),
          frontier: [...queue],
          highlightedEdges: [...treeEdges],
          distances: { ...distances },
          path: [],
          description: `Visit ${neighbor.to} from ${u} (hop distance ${distances[neighbor.to]}).`,
        });
      }
    }
  }

  return steps;
}

export function runDFS(
  nodes: GraphNodeData[],
  edges: GraphEdgeData[],
  startId: string,
  targetId?: string
): GraphStep[] {
  const adj = buildAdjacency(nodes, edges);
  if (!adj[startId]) return [];

  const steps: GraphStep[] = [];
  const visited = new Set<string>();
  const parent: Record<string, string | null> = { [startId]: null };
  const treeEdges: string[] = [];
  const stack: Array<{ node: string; fromEdge: string | null }> = [
    { node: startId, fromEdge: null },
  ];

  while (stack.length > 0) {
    const current = stack.pop()!;
    const u = current.node;
    if (visited.has(u)) continue;

    visited.add(u);
    if (current.fromEdge) treeEdges.push(current.fromEdge);

    steps.push({
      stepIndex: steps.length,
      currentNode: u,
      visited: Array.from(visited),
      frontier: stack.map((s) => s.node),
      highlightedEdges: [...treeEdges],
      distances: {},
      path: targetId && u === targetId ? reconstructPath(parent, startId, targetId) : [],
      description: `Explore node ${u} via depth-first stack.`,
    });

    if (targetId && u === targetId) {
      return steps;
    }

    const neighbors = [...adj[u]].reverse();
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor.to)) {
        if (!(neighbor.to in parent)) {
          parent[neighbor.to] = u;
        }
        stack.push({ node: neighbor.to, fromEdge: neighbor.edgeId });
      }
    }
  }

  return steps;
}

export function runDijkstra(
  nodes: GraphNodeData[],
  edges: GraphEdgeData[],
  startId: string,
  targetId?: string
): GraphStep[] {
  const adj = buildAdjacency(nodes, edges);
  if (!adj[startId]) return [];

  const steps: GraphStep[] = [];
  const distances: Record<string, number> = {};
  const parent: Record<string, string | null> = {};
  const parentEdge: Record<string, string | null> = {};
  const settled = new Set<string>();
  const unvisited = new Set<string>();

  for (const n of nodes) {
    distances[n.id] = n.id === startId ? 0 : Infinity;
    parent[n.id] = null;
    parentEdge[n.id] = null;
    unvisited.add(n.id);
  }

  steps.push({
    stepIndex: 0,
    currentNode: startId,
    visited: [],
    frontier: [startId],
    highlightedEdges: [],
    distances: { ...distances },
    path: [],
    description: `Initialize Dijkstra distances: ${startId} = 0, others = ∞.`,
  });

  while (unvisited.size > 0) {
    let u: string | null = null;
    let bestDist = Infinity;
    for (const candidate of unvisited) {
      if (distances[candidate] < bestDist) {
        bestDist = distances[candidate];
        u = candidate;
      }
    }

    if (u === null || bestDist === Infinity) break;
    unvisited.delete(u);
    settled.add(u);

    const activeTreeEdges = Object.values(parentEdge).filter(
      (e): e is string => e !== null
    );

    if (targetId && u === targetId) {
      const path = reconstructPath(parent, startId, targetId);
      const pathEdges = edgesForPath(path, edges);
      steps.push({
        stepIndex: steps.length,
        currentNode: u,
        visited: Array.from(settled),
        frontier: Array.from(unvisited).filter((id) => distances[id] < Infinity),
        highlightedEdges: pathEdges,
        distances: { ...distances },
        path,
        description: `Shortest path to ${targetId} settled with total weight ${distances[u]}: ${path.join(' -> ')}.`,
      });
      return steps;
    }

    for (const neighbor of adj[u]) {
      if (settled.has(neighbor.to)) continue;
      const alt = distances[u] + neighbor.weight;
      if (alt < distances[neighbor.to]) {
        distances[neighbor.to] = alt;
        parent[neighbor.to] = u;
        parentEdge[neighbor.to] = neighbor.edgeId;
      }
    }

    steps.push({
      stepIndex: steps.length,
      currentNode: u,
      visited: Array.from(settled),
      frontier: Array.from(unvisited).filter((id) => distances[id] < Infinity),
      highlightedEdges: activeTreeEdges,
      distances: { ...distances },
      path: [],
      description: `Settled ${u} (cost ${distances[u]}) and relaxed outgoing edges.`,
    });
  }

  return steps;
}

export function runPrimMST(
  nodes: GraphNodeData[],
  edges: GraphEdgeData[],
  startId: string
): GraphStep[] {
  const adj = buildAdjacency(nodes, edges);
  if (!adj[startId]) return [];

  const steps: GraphStep[] = [];
  const inTree = new Set<string>([startId]);
  const mstEdges: string[] = [];
  let totalCost = 0;

  steps.push({
    stepIndex: 0,
    currentNode: startId,
    visited: [startId],
    frontier: [],
    highlightedEdges: [],
    distances: { totalCost: 0 },
    path: [],
    description: `Start Prim's Minimum Spanning Tree from root ${startId}.`,
  });

  while (inTree.size < nodes.length) {
    let bestEdge: { from: string; to: string; weight: number; edgeId: string } | null =
      null;

    for (const u of inTree) {
      for (const edge of adj[u]) {
        if (!inTree.has(edge.to)) {
          if (!bestEdge || edge.weight < bestEdge.weight) {
            bestEdge = { from: u, to: edge.to, weight: edge.weight, edgeId: edge.edgeId };
          }
        }
      }
    }

    if (!bestEdge) break;
    inTree.add(bestEdge.to);
    mstEdges.push(bestEdge.edgeId);
    totalCost += bestEdge.weight;

    steps.push({
      stepIndex: steps.length,
      currentNode: bestEdge.to,
      visited: Array.from(inTree),
      frontier: [],
      highlightedEdges: [...mstEdges],
      distances: { totalCost },
      path: [],
      description: `Added minimum edge ${bestEdge.from}–${bestEdge.to} (weight ${bestEdge.weight}, MST total = ${totalCost}).`,
    });
  }

  return steps;
}

function reconstructPath(
  parent: Record<string, string | null>,
  startId: string,
  targetId: string
): string[] {
  const path: string[] = [];
  let curr: string | null = targetId;
  while (curr !== null) {
    path.unshift(curr);
    if (curr === startId) break;
    curr = parent[curr] ?? null;
  }
  return path[0] === startId ? path : [];
}

function edgesForPath(path: string[], edges: GraphEdgeData[]): string[] {
  const result: string[] = [];
  for (let i = 0; i < path.length - 1; i++) {
    const a = path[i];
    const b = path[i + 1];
    const match = edges.find(
      (e) => (e.source === a && e.target === b) || (e.source === b && e.target === a)
    );
    if (match) result.push(match.id);
  }
  return result;
}
